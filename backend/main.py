from datetime import datetime
from enum import Enum
from typing import Any
from uuid import uuid4
import os

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from sqlalchemy import DateTime, Float, ForeignKey, JSON, String, Text, create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship, sessionmaker


DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./rathod_prints.db")

engine = create_engine(DATABASE_URL, future=True, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False, future=True)


class Base(DeclarativeBase):
    pass


class OrderStatus(str, Enum):
    pending = "Pending"
    printing = "Printing"
    shipped = "Shipped"
    delivered = "Delivered"


class CustomDesign(Base):
    __tablename__ = "custom_designs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid4()))
    product_type: Mapped[str] = mapped_column(String(50), index=True)
    design_name: Mapped[str | None] = mapped_column(String(120), nullable=True)
    preview_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    design_data: Mapped[dict[str, Any]] = mapped_column(JSON)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )

    orders: Mapped[list["Order"]] = relationship(back_populates="design")


class Order(Base):
    __tablename__ = "orders"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid4()))
    customer_name: Mapped[str] = mapped_column(String(120))
    customer_email: Mapped[str] = mapped_column(String(160), index=True)
    customer_phone: Mapped[str | None] = mapped_column(String(20), nullable=True)
    product_type: Mapped[str] = mapped_column(String(50), index=True)
    quantity: Mapped[int] = mapped_column(default=1)
    total_amount: Mapped[float] = mapped_column(Float)
    shipping_address: Mapped[dict[str, Any]] = mapped_column(JSON)
    status: Mapped[str] = mapped_column(String(20), default=OrderStatus.pending.value, index=True)
    erp_notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    design_id: Mapped[str | None] = mapped_column(ForeignKey("custom_designs.id"), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )

    design: Mapped[CustomDesign | None] = relationship(back_populates="orders")


Base.metadata.create_all(bind=engine)


class DesignCreate(BaseModel):
    product_type: str = Field(..., examples=["phone_case", "t_shirt", "mug"])
    design_name: str | None = None
    preview_url: str | None = None
    design_data: dict[str, Any]


class DesignRead(DesignCreate):
    model_config = ConfigDict(from_attributes=True)

    id: str
    created_at: datetime
    updated_at: datetime


class ShippingAddress(BaseModel):
    line1: str
    line2: str | None = None
    city: str
    state: str
    postal_code: str
    country: str = "India"


class OrderCreate(BaseModel):
    customer_name: str
    customer_email: EmailStr
    customer_phone: str | None = None
    product_type: str
    quantity: int = Field(default=1, ge=1)
    total_amount: float = Field(..., gt=0)
    shipping_address: ShippingAddress
    design_id: str | None = None
    erp_notes: str | None = None


class OrderRead(OrderCreate):
    model_config = ConfigDict(from_attributes=True)

    id: str
    status: OrderStatus
    created_at: datetime
    updated_at: datetime


class OrderStatusUpdate(BaseModel):
    status: OrderStatus
    erp_notes: str | None = None


app = FastAPI(
    title="Rathod Prints ERP API",
    description="FastAPI backend for a print personalization storefront with lightweight ERP order tracking.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def read_root():
    return {
        "service": "Rathod Prints ERP API",
        "database": DATABASE_URL,
        "company": "Rathod Prints",
        "location": "Mumbai, Maharashtra",
    }


@app.get("/health")
def health_check():
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}


@app.get("/catalog")
def get_catalog():
    return {
        "categories": [
            "Tech accessories",
            "Home decor",
            "Apparel",
        ],
        "products": [
            {"slug": "phone_case", "name": "Custom Mobile Cover", "price": 499},
            {"slug": "t_shirt", "name": "Custom T-Shirt", "price": 799},
            {"slug": "mug", "name": "Custom Mug", "price": 349},
        ],
    }


@app.post("/designs", response_model=DesignRead, status_code=201)
def create_design(payload: DesignCreate, db: Session = Depends(get_db)):
    design = CustomDesign(
        product_type=payload.product_type,
        design_name=payload.design_name,
        preview_url=payload.preview_url,
        design_data=payload.design_data,
    )
    db.add(design)
    db.commit()
    db.refresh(design)
    return design


@app.get("/designs/{design_id}", response_model=DesignRead)
def get_design(design_id: str, db: Session = Depends(get_db)):
    design = db.get(CustomDesign, design_id)
    if not design:
        raise HTTPException(status_code=404, detail="Design not found")
    return design


@app.post("/orders", response_model=OrderRead, status_code=201)
def create_order(payload: OrderCreate, db: Session = Depends(get_db)):
    if payload.design_id:
        design = db.get(CustomDesign, payload.design_id)
        if not design:
            raise HTTPException(status_code=404, detail="Design not found for this order")

    order = Order(
        customer_name=payload.customer_name,
        customer_email=payload.customer_email,
        customer_phone=payload.customer_phone,
        product_type=payload.product_type,
        quantity=payload.quantity,
        total_amount=payload.total_amount,
        shipping_address=payload.shipping_address.model_dump(),
        status=OrderStatus.pending.value,
        design_id=payload.design_id,
        erp_notes=payload.erp_notes,
    )
    db.add(order)
    db.commit()
    db.refresh(order)
    return order


@app.get("/orders", response_model=list[OrderRead])
def list_orders(status: OrderStatus | None = None, db: Session = Depends(get_db)):
    query = db.query(Order).order_by(Order.created_at.desc())
    if status:
        query = query.filter(Order.status == status.value)
    return query.all()


@app.get("/orders/{order_id}", response_model=OrderRead)
def get_order(order_id: str, db: Session = Depends(get_db)):
    order = db.get(Order, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order


@app.patch("/orders/{order_id}/status", response_model=OrderRead)
def update_order_status(order_id: str, payload: OrderStatusUpdate, db: Session = Depends(get_db)):
    order = db.get(Order, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.status = payload.status.value
    if payload.erp_notes is not None:
        order.erp_notes = payload.erp_notes

    db.add(order)
    db.commit()
    db.refresh(order)
    return order
