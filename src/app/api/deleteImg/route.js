import { NextResponse } from 'next/server';
import cloudinary from '../../../libs/cloudinary';

export async function POST(request) {
  try {
    const body = await request.json();
    const { imageUrl } = body;

    if (!imageUrl) {
      return NextResponse.json({ message: 'Missing imageUrl' }, { status: 400 });
    }

    const parts = imageUrl.split('/');
    const fileNameWithExtension = parts[parts.length - 1];
    const publicId = fileNameWithExtension.substring(0, fileNameWithExtension.lastIndexOf('.'));

    await cloudinary.uploader.destroy(publicId);

    return NextResponse.json({ message: 'Image deleted successfully' });
  } catch (error) {
    return NextResponse.json({ message: 'Failed to delete image: ' + error.message }, { status: 500 });
  }
}
