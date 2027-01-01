from PIL import Image
import os

base = r"C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build"
jobs = [
    ("official_23-24-2.png", 0.46, 0.04, 0.92, 0.42, "crop_2324_p2_calc3.png"),
    ("official_23-24-2.png", 0.46, 0.40, 0.92, 0.92, "crop_2324_p2_calc4.png"),
    ("official_23-24-3.png", 0.02, 0.04, 0.50, 0.45, "crop_2324_p3_four.png"),
    ("official_23-24-3.png", 0.48, 0.42, 0.98, 0.95, "crop_2324_p3_six.png"),
    ("official_21-22-1.png", 0.48, 0.24, 0.98, 0.52, "crop_2122_p1_fill.png"),
    ("official_21-22-3.png", 0.02, 0.04, 0.52, 0.45, "crop_2122_p3_four.png"),
    ("official_21-22-3.png", 0.50, 0.04, 0.98, 0.40, "crop_2122_p3_six.png"),
]
for fn, x0, y0, x1, y1, out in jobs:
    im = Image.open(os.path.join(base, fn))
    w, h = im.size
    c = im.crop((int(w * x0), int(h * y0), int(w * x1), int(h * y1)))
    c = c.resize((c.width * 2, c.height * 2), Image.LANCZOS)
    c.save(os.path.join(base, out))
    print(out, c.size)