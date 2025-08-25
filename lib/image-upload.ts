export interface ImageUploadResponse {
  success: boolean;
  url?: string;
  error?: string;
  filename?: string;
  originalName?: string;
  size?: number;
  mimetype?: string;
}

// Your local API endpoint configuration
const LOCAL_API_BASE_URL = "http://localhost:3005";
const UPLOAD_ENDPOINT = `${LOCAL_API_BASE_URL}/v1/api/gallery/upload-image`;

export async function uploadImageToLocalAPI(
  file: File,
  title: string = "Untitled",
  category: string = "General"
): Promise<ImageUploadResponse> {
  try {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);
    formData.append("category", category);

    console.log("[v0] Uploading to local API:", {
      filename: file.name,
      size: file.size,
      type: file.type
    });

    const response = await fetch(UPLOAD_ENDPOINT, {
      method: "POST",
      headers: {
        "accept": "application/json",
      },
      body: formData,
    });

    const data = await response.json();

    console.log("[v0] Local API response:", data);

    if (response.status === 201 && data.status === 201) {
      return {
        success: true,
        url: data.data.url,
        filename: data.data.filename,
        originalName: data.data.originalName,
        size: data.data.size,
        mimetype: data.data.mimetype,
      };
    } else {
      return {
        success: false,
        error: data.message || `Upload failed with status ${response.status}`,
      };
    }
  } catch (error) {
    console.error("[v0] Local API upload error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Upload failed due to network error",
    };
  }
}

// Fallback: Convert to base64 data URL (for small images only)
export async function convertToDataURL(file: File): Promise<ImageUploadResponse> {
  try {
    // Check file size (limit to 1MB for data URLs)
    if (file.size > 1024 * 1024) {
      return {
        success: false,
        error: "File too large for data URL (max 1MB)",
      };
    }

    const base64 = await fileToBase64(file);
    return {
      success: true,
      url: base64,
      filename: file.name,
      originalName: file.name,
      size: file.size,
      mimetype: file.type,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Conversion failed",
    };
  }
}

// Helper function to convert file to base64
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

// Main upload function with fallback options
export async function uploadImage(
  file: File,
  title?: string,
  category?: string
): Promise<ImageUploadResponse> {
  console.log("[v0] Starting image upload process");

  // Try local API first
  console.log("[v0] Attempting local API upload");
  const localApiResult = await uploadImageToLocalAPI(file, title, category);
  
  if (localApiResult.success) {
    console.log("[v0] Local API upload successful");
    return localApiResult;
  }

  console.log("[v0] Local API failed, using data URL fallback");
  // Fallback to data URL for small files
  return await convertToDataURL(file);
}

// Additional utility functions for better API integration

export interface UploadOptions {
  title?: string;
  category?: string;
  metadata?: Record<string, any>;
}

export async function uploadImageWithOptions(
  file: File,
  options: UploadOptions = {}
): Promise<ImageUploadResponse> {
  const { title = "Untitled", category = "General", metadata } = options;
  
  const formData = new FormData();
  formData.append("image", file);
  formData.append("title", title);
  formData.append("category", category);
  
  if (metadata) {
    formData.append("metadata", JSON.stringify(metadata));
  }

  try {
    const response = await fetch(UPLOAD_ENDPOINT, {
      method: "POST",
      headers: {
        "accept": "application/json",
      },
      body: formData,
    });

    const data = await response.json();

    if (response.status === 201 && data.status === 201) {
      return {
        success: true,
        url: data.data.url,
        filename: data.data.filename,
        originalName: data.data.originalName,
        size: data.data.size,
        mimetype: data.data.mimetype,
      };
    } else {
      return {
        success: false,
        error: data.message || `Upload failed with status ${response.status}`,
      };
    }
  } catch (error) {
    console.error("[v0] Upload with options error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Upload failed",
    };
  }
}

// Function to handle multiple file uploads
export async function uploadMultipleImages(
  files: File[],
  title?: string,
  category?: string
): Promise<ImageUploadResponse[]> {
  console.log("[v0] Starting multiple image upload process");
  
  const uploadPromises = files.map((file, index) => {
    const fileTitle = title ? `${title} ${index + 1}` : `Image ${index + 1}`;
    return uploadImage(file, fileTitle, category);
  });

  return Promise.all(uploadPromises);
}

// Function to validate file before upload
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // Check file type
  const validImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
  if (!validImageTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type: ${file.type}. Supported types: ${validImageTypes.join(', ')}`
    };
  }

  // Check file size (limit to 10MB)
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File too large: ${(file.size / 1024 / 1024).toFixed(2)}MB. Maximum size: 10MB`
    };
  }

  return { valid: true };
}

// Usage example function
export async function handleImageUpload(
  file: File,
  onProgress?: (progress: number) => void,
  options: UploadOptions = {}
): Promise<ImageUploadResponse> {
  // Validate file first
  const validation = validateImageFile(file);
  if (!validation.valid) {
    return {
      success: false,
      error: validation.error
    };
  }

  // Simulate progress (you can replace this with actual progress tracking if your API supports it)
  if (onProgress) {
    onProgress(10);
    setTimeout(() => onProgress(50), 100);
    setTimeout(() => onProgress(80), 200);
  }

  try {
    const result = Object.keys(options).length > 0
      ? await uploadImageWithOptions(file, options)
      : await uploadImage(file);

    if (onProgress) {
      setTimeout(() => onProgress(100), 300);
    }

    return result;
  } catch (error) {
    if (onProgress) {
      onProgress(0); // Reset progress on error
    }
    throw error;
  }
}