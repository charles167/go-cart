import imagekit from "@/configs/imagekit";

async function testUpload() {
  try {
    const res = await imagekit.upload({
      file: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...",
      fileName: "test.png",
    });
    console.log("✅ Upload success:", res.url);
  } catch (err) {
    console.error("❌ Upload failed:", err.message);
  }
}

testUpload();
