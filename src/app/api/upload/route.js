import { NextResponse } from 'next/server';
import cloudinary from '../../../libs/cloudinary';
import { processImage } from '../../../libs/processImage';

export async function POST(request) {
  try {
    const data = await request.formData();
    const image = data.get("image");

    if (!image) {
      return NextResponse.json({ message: "Image is required" }, { status: 400 });
    }

    const validTypes = ["image/png", "image/jpeg"];
    if (!validTypes.includes(image.type)) {
      return NextResponse.json({ message: "Only PNG or JPG images are allowed" }, { status: 400 });
    }

    const buffer = await processImage(image);

    const res = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          resource_type: "image",
        },
        (err, result) => {
          if (err) reject(err);
          resolve(result);
        }
      ).end(buffer);
    });

    return NextResponse.json({ url: res.secure_url });
  } catch (error) {
    return NextResponse.json({ message: "Upload failed: " + error.message }, { status: 500 });
  }
}
