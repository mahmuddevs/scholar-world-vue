export const uploadImageToImgBB = async (file: File): Promise<string> => {
  const apiKey = import.meta.env.VITE_IBB_API_KEY;
  if (!apiKey) {
    throw new Error("ImgBB API key is missing. Please add VITE_IBB_API_KEY to your .env file.");
  }

  const form = new FormData();
  form.append('image', file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: 'POST',
    body: form,
  });

  if (!response.ok) {
    throw new Error('Image upload failed. Please try again.');
  }

  const data = await response.json();
  if (data?.data?.url) {
    return data.data.url;
  } else {
    throw new Error('Failed to retrieve uploaded image URL.');
  }
};
