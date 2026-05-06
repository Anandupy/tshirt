import { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";

const productOptions = {
  phone_case: {
    label: "Mobile Cover",
    canvas: { width: 320, height: 460 },
    body: { x: 62, y: 24, width: 196, height: 404, rx: 28, fill: "#111827" },
    printArea: { x: 82, y: 88, width: 156, height: 236 },
    hint: "Front surface print",
  },
  t_shirt: {
    label: "T-Shirt",
    canvas: { width: 340, height: 430 },
    body: { x: 46, y: 24, width: 248, height: 346, rx: 24, fill: "#F8FAFC" },
    printArea: { x: 101, y: 118, width: 138, height: 148 },
    hint: "Chest print zone",
  },
  mug: {
    label: "Mug",
    canvas: { width: 360, height: 320 },
    body: { x: 52, y: 74, width: 198, height: 148, rx: 18, fill: "#FFFFFF" },
    printArea: { x: 86, y: 94, width: 130, height: 108 },
    hint: "Wraparound artwork",
  },
};

const fontOptions = [
  "Poppins",
  "Manrope",
  "Georgia",
  "Courier New",
  "Trebuchet MS",
  "Impact",
];

export default function ProductCustomizer() {
  const canvasElementRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const [selectedProduct, setSelectedProduct] = useState("phone_case");
  const [textValue, setTextValue] = useState("Rathod Prints");
  const [fontFamily, setFontFamily] = useState("Poppins");
  const [fillColor, setFillColor] = useState("#0f172a");
  const [exportJson, setExportJson] = useState("");
  const [activeObjectType, setActiveObjectType] = useState("None");

  useEffect(() => {
    const product = productOptions[selectedProduct];
    const canvas = new fabric.Canvas(canvasElementRef.current, {
      width: product.canvas.width,
      height: product.canvas.height,
      backgroundColor: "#F8FAFC",
      preserveObjectStacking: true,
      selection: true,
    });

    fabricCanvasRef.current = canvas;
    paintMockup(canvas, selectedProduct);

    const syncSelection = () => {
      const activeObject = canvas.getActiveObject();
      if (!activeObject) {
        setActiveObjectType("None");
        return;
      }

      setActiveObjectType(activeObject.type ?? "Object");
      if (activeObject.type === "textbox") {
        setFontFamily(activeObject.fontFamily || "Poppins");
        setFillColor(activeObject.fill || "#0f172a");
      }
    };

    canvas.on("selection:created", syncSelection);
    canvas.on("selection:updated", syncSelection);
    canvas.on("selection:cleared", () => setActiveObjectType("None"));

    return () => {
      canvas.dispose();
      fabricCanvasRef.current = null;
    };
  }, [selectedProduct]);

  const addTextLayer = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) {
      return;
    }

    const textbox = new fabric.Textbox(textValue || "Your Text", {
      left: 110,
      top: 120,
      width: 130,
      fontSize: 28,
      fontFamily,
      fill: fillColor,
      fontWeight: 700,
      textAlign: "center",
      editable: true,
      cornerStyle: "circle",
      transparentCorners: false,
    });

    canvas.add(textbox);
    canvas.setActiveObject(textbox);
    canvas.renderAll();
    setActiveObjectType("textbox");
  };

  const uploadImage = (event) => {
    const file = event.target.files?.[0];
    const canvas = fabricCanvasRef.current;

    if (!file || !canvas) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      fabric.Image.fromURL(reader.result, (image) => {
        image.set({
          left: 92,
          top: 120,
          cornerStyle: "circle",
          transparentCorners: false,
        });
        image.scaleToWidth(120);
        canvas.add(image);
        canvas.setActiveObject(image);
        canvas.renderAll();
        setActiveObjectType("image");
      });
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const updateActiveTextStyle = (property, value) => {
    const canvas = fabricCanvasRef.current;
    const activeObject = canvas?.getActiveObject();

    if (!activeObject || activeObject.type !== "textbox") {
      return;
    }

    activeObject.set(property, value);
    canvas.renderAll();
  };

  const deleteSelectedObject = () => {
    const canvas = fabricCanvasRef.current;
    const activeObject = canvas?.getActiveObject();

    if (!canvas || !activeObject) {
      return;
    }

    canvas.remove(activeObject);
    canvas.discardActiveObject();
    canvas.renderAll();
    setActiveObjectType("None");
  };

  const exportDesign = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) {
      return;
    }

    setExportJson(
      JSON.stringify(
        {
          productType: selectedProduct,
          design: canvas.toJSON(),
          preview: canvas.toDataURL({
            format: "png",
            quality: 1,
          }),
        },
        null,
        2
      )
    );
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <aside className="space-y-5 rounded-4xl bg-mist p-5">
        <div>
          <label className="text-sm font-semibold text-slate-700">Product Type</label>
          <div className="mt-3 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            {Object.entries(productOptions).map(([value, product]) => (
              <button
                key={value}
                type="button"
                onClick={() => setSelectedProduct(value)}
                className={`rounded-3xl border px-4 py-3 text-left transition ${
                  selectedProduct === value
                    ? "border-ink bg-ink text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                <p className="font-semibold">{product.label}</p>
                <p className={`text-xs ${selectedProduct === value ? "text-white/70" : "text-slate-500"}`}>
                  {product.hint}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-4">
          <label className="text-sm font-semibold text-slate-700">Text Content</label>
          <input
            value={textValue}
            onChange={(event) => setTextValue(event.target.value)}
            placeholder="Type your message"
            className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none ring-0 transition focus:border-ink"
          />
        </div>

        <div className="grid gap-4 rounded-3xl bg-white p-4 sm:grid-cols-2 xl:grid-cols-1">
          <div>
            <label className="text-sm font-semibold text-slate-700">Font Family</label>
            <select
              value={fontFamily}
              onChange={(event) => {
                const nextFont = event.target.value;
                setFontFamily(nextFont);
                updateActiveTextStyle("fontFamily", nextFont);
              }}
              className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-ink"
            >
              {fontOptions.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Text Color</label>
            <input
              type="color"
              value={fillColor}
              onChange={(event) => {
                const nextColor = event.target.value;
                setFillColor(nextColor);
                updateActiveTextStyle("fill", nextColor);
              }}
              className="mt-3 h-[50px] w-full cursor-pointer rounded-2xl border border-slate-200 bg-white p-2"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <button
            type="button"
            onClick={addTextLayer}
            className="rounded-2xl bg-coral px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
          >
            Add Text Layer
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          >
            Upload PNG / JPG
          </button>
          <button
            type="button"
            onClick={deleteSelectedObject}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          >
            Delete Selected
          </button>
          <button
            type="button"
            onClick={exportDesign}
            className="rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Export Design JSON
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg"
          onChange={uploadImage}
          className="hidden"
        />

        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-800">Selection</p>
          <p className="mt-2">Active object: {activeObjectType}</p>
          <p className="mt-2">
            Tip: once a layer is selected, Fabric.js gives you drag, rotate, and resize handles directly on the mockup.
          </p>
        </div>
      </aside>

      <section className="grid gap-5">
        <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-inner">
          <div className="border-b border-slate-100 px-5 py-4">
            <p className="text-sm font-semibold text-slate-700">
              Live preview: {productOptions[selectedProduct].label}
            </p>
          </div>
          <div className="flex items-center justify-center p-4 sm:p-6">
            <canvas ref={canvasElementRef} className="max-w-full rounded-3xl" />
          </div>
        </div>

        <div className="rounded-4xl bg-ink p-5 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">Export payload</p>
          <p className="mt-2 text-sm leading-6 text-white/75">
            This JSON is ready to store in the `custom_designs` table and link to an order in the ERP backend.
          </p>
          <textarea
            readOnly
            value={exportJson}
            placeholder="Exported design JSON will appear here."
            className="mt-4 min-h-[220px] w-full rounded-3xl border border-white/10 bg-white/5 p-4 font-mono text-xs text-white/85 outline-none"
          />
        </div>
      </section>
    </div>
  );
}

function paintMockup(canvas, selectedProduct) {
  const product = productOptions[selectedProduct];

  canvas.clear();
  canvas.setBackgroundColor("#F8FAFC", canvas.renderAll.bind(canvas));

  const shadow = new fabric.Rect({
    left: product.body.x + 10,
    top: product.body.y + 12,
    width: product.body.width,
    height: product.body.height,
    rx: product.body.rx,
    ry: product.body.rx,
    fill: "rgba(15, 23, 42, 0.08)",
    selectable: false,
    evented: false,
  });

  const base = new fabric.Rect({
    left: product.body.x,
    top: product.body.y,
    width: product.body.width,
    height: product.body.height,
    rx: product.body.rx,
    ry: product.body.rx,
    fill: product.body.fill,
    stroke: "#CBD5E1",
    strokeWidth: 1,
    selectable: false,
    evented: false,
  });

  const printArea = new fabric.Rect({
    left: product.printArea.x,
    top: product.printArea.y,
    width: product.printArea.width,
    height: product.printArea.height,
    fill: "rgba(255,255,255,0.58)",
    stroke: "#94A3B8",
    strokeWidth: 1.2,
    strokeDashArray: [8, 6],
    selectable: false,
    evented: false,
  });

  const label = new fabric.Text(product.hint, {
    left: product.printArea.x + product.printArea.width / 2,
    top: product.printArea.y + product.printArea.height + 14,
    fontFamily: "Manrope",
    fontSize: 14,
    fill: "#64748B",
    originX: "center",
    selectable: false,
    evented: false,
  });

  canvas.add(shadow, base, printArea, label);

  if (selectedProduct === "phone_case") {
    canvas.add(
      new fabric.Rect({
        left: 145,
        top: 42,
        width: 30,
        height: 8,
        rx: 4,
        fill: "#374151",
        selectable: false,
        evented: false,
      })
    );
  }

  if (selectedProduct === "t_shirt") {
    canvas.add(
      new fabric.Circle({
        left: 142,
        top: 36,
        radius: 26,
        fill: "#E2E8F0",
        selectable: false,
        evented: false,
      })
    );
  }

  if (selectedProduct === "mug") {
    canvas.add(
      new fabric.Rect({
        left: 240,
        top: 100,
        width: 44,
        height: 92,
        rx: 18,
        ry: 18,
        fill: "transparent",
        stroke: "#CBD5E1",
        strokeWidth: 10,
        selectable: false,
        evented: false,
      })
    );
  }

  canvas.renderAll();
}
