interface ImgurResponse {
  data: {
    id: string
    title: string | null
    description: string | null
    datetime: number
    type: string
    animated: boolean
    width: number
    height: number
    size: number
    views: number
    bandwidth: number
    vote: string | null
    favorite: boolean
    nsfw: boolean | null
    section: string | null
    account_url: string | null
    account_id: number | null
    is_ad: boolean
    in_most_viral: boolean
    has_sound: boolean
    tags: string[]
    ad_type: number
    ad_url: string
    edited: string
    in_gallery: boolean
    deletehash: string
    name: string
    link: string
  }
  success: boolean
  status: number
}

export class ImgurService {
  private static readonly CLIENT_ID = "546c25a59c58ad7"
  private static readonly API_URL = "https://api.imgur.com/3/image"

  static async uploadImage(file: File): Promise<string> {
    const base64 = await this.fileToBase64(file)

    try {
      const response = await fetch(this.API_URL, {
        method: "POST",
        headers: {
          Authorization: `Client-ID ${this.CLIENT_ID}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: base64.split(",")[1], // Remove data:image/jpeg;base64, prefix
          type: "base64",
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error("Imgur API Error:", errorText)
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: ImgurResponse = await response.json()

      if (data.success) {
        return data.data.link
      } else {
        throw new Error("Failed to upload image to Imgur")
      }
    } catch (error) {
      console.error("Error uploading to Imgur:", error)
      throw new Error("Failed to upload image")
    }
  }

  private static fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = (error) => reject(error)
    })
  }

  static async uploadImageFromUrl(imageUrl: string): Promise<string> {
    try {
      const response = await fetch(this.API_URL, {
        method: "POST",
        headers: {
          Authorization: `Client-ID ${this.CLIENT_ID}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: imageUrl,
          type: "url",
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error("Imgur API Error:", errorText)
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: ImgurResponse = await response.json()

      if (data.success) {
        return data.data.link
      } else {
        throw new Error("Failed to upload image to Imgur")
      }
    } catch (error) {
      console.error("Error uploading to Imgur:", error)
      throw new Error("Failed to upload image")
    }
  }
}
