"use client"

import { useState, useRef, useCallback } from "react"
import Cropper, { type Area, type Point } from "react-easy-crop"
import { Camera, X, RotateCw, ZoomIn, Check, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Slider } from "@/components/ui/slider"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import useAxios from "@/hooks/use-axios"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { updateProfile } from "@/lib/apis/authClient"
import { queryKeys } from "@/lib/queries/queryKeys"

interface ProfileImageProps {
  currentImage?: string | null | undefined
}

const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image()
    img.addEventListener("load", () => resolve(img))
    img.addEventListener("error", (err) => reject(err))
    img.setAttribute("crossOrigin", "anonymous")
    img.src = url
  })

const getCroppedImg = async (
  imageSrc: string,
  pixelCrop: Area,
  rotation = 0,
): Promise<Blob> => {
  const image = await createImage(imageSrc)
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")

  if (!ctx) throw new Error("Cannot get 2d context")

  const safeArea = Math.max(image.width, image.height) * 2.828
  canvas.width = safeArea
  canvas.height = safeArea

  ctx.translate(safeArea / 2, safeArea / 2)
  ctx.rotate((rotation * Math.PI) / 180)
  ctx.translate(-safeArea / 2, -safeArea / 2)

  ctx.drawImage(
    image,
    safeArea / 2 - image.width * 0.5,
    safeArea / 2 - image.height * 0.5,
  )

  const data = ctx.getImageData(0, 0, safeArea, safeArea)

  canvas.width = pixelCrop.width
  canvas.height = pixelCrop.height

  ctx.putImageData(
    data,
    Math.round(0 - safeArea / 2 + image.width * 0.5 - pixelCrop.x),
    Math.round(0 - safeArea / 2 + image.height * 0.5 - pixelCrop.y),
  )

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error("toBlob returned null"))
      },
      "image/jpeg",
      0.92,
    )
  })
}

export default function ProfileImage({ currentImage }: ProfileImageProps) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const axios = useAxios()
  const queryClient = useQueryClient()

  const [isEditing, setIsEditing] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const updateProfileMutation = useMutation({
    mutationFn: async (values: FormData) => {
      return await updateProfile(axios, values)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.currentUser })
      if (isEditing) handleClose()
    },
    onError: (err) => {
      console.error("Profile update failed:", err)
    },
  })

  const onCropComplete = useCallback(
    (croppedArea: Area, croppedAreaPixels: Area) => {
      setCroppedAreaPixels(croppedAreaPixels)
    },
    [],
  )

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      setSelectedImage(reader.result as string)
      setIsEditing(true)
      setCrop({ x: 0, y: 0 })
      setZoom(1)
      setRotation(0)
      setCroppedAreaPixels(null)
    }
    reader.readAsDataURL(file)

    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleClose = () => {
    setIsEditing(false)
    setSelectedImage(null)
    setCrop({ x: 0, y: 0 })
    setZoom(1)
    setRotation(0)
    setCroppedAreaPixels(null)
  }

  const handleSave = async () => {
    if (!selectedImage || !croppedAreaPixels) return

    try {
      const croppedBlob = await getCroppedImg(
        selectedImage,
        croppedAreaPixels,
        rotation,
      )

      const formData = new FormData()
      formData.append("image", croppedBlob, "profile.jpg")
      formData.append("_method", "PATCH")

      updateProfileMutation.mutate(formData)
    } catch (err) {
      console.error("Crop / save failed:", err)
    }
  }

  const handleRemove = () => {
    const formData = new FormData()
    formData.append("image", "")
    formData.append("_method", "PATCH")

    updateProfileMutation.mutate(formData)
  }

  const handleImageClick = () => {
    if (currentImage) {
      fileInputRef.current?.click()
    } else {
      fileInputRef.current?.click()
    }
  }

  const hasImage = !!currentImage

  return (
    <>
      <div className="relative w-fit flex flex-col gap-4 group">
        <div
          className="relative w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer overflow-hidden"
          onClick={handleImageClick}
        >
          {currentImage ? (
            <img
              src={currentImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <Camera size={40} className="text-gray-400" />
          )}
        </div>
        {/* {hasImage && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleRemove()
            }}
            className="absolute top-0 right-0 bg-white text-[#666] cursor-pointer rounded-full w-6 h-6 flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors z-10 transform translate-x-1/4 -translate-y-1/4"
            title="Remove profile picture"
            aria-label="Remove profile picture"
          >
            <X size={14} />
          </button>
        )} */}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
        />

        <p className="text-[12px] text-gray-500">
          {t("account.info.uploadPhoto")}
        </p>
      </div>

      <Dialog open={isEditing} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t("account.info.editPhoto")}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="relative w-full aspect-square max-w-[min(90vw,480px)] mx-auto bg-gray-100 rounded-xl overflow-hidden shadow-inner">
              {selectedImage && (
                <Cropper
                  image={selectedImage}
                  crop={crop}
                  zoom={zoom}
                  rotation={rotation}
                  aspect={1}
                  cropShape="round"
                  showGrid={false}
                  restrictPosition={true}
                  minZoom={1.1}
                  maxZoom={5}
                  cropSize={{ width: 300, height: 300 }}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onRotationChange={setRotation}
                  onCropComplete={onCropComplete}
                />
              )}
            </div>

            <div className="space-y-5 px-1 sm:px-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label className="font-medium flex items-center gap-2">
                    <ZoomIn size={16} />
                    {t("account.info.zoom")}
                  </label>
                  <span className="text-gray-500">
                    {Math.round(zoom * 100)}%
                  </span>
                </div>
                <Slider
                  value={[zoom]}
                  onValueChange={([v]) => setZoom(v)}
                  min={1.1}
                  max={5}
                  step={0.05}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label className="font-medium flex items-center gap-2">
                    <RotateCw size={16} />
                    {t("account.info.rotate")}
                  </label>
                  <span className="text-gray-500">{rotation}°</span>
                </div>
                <Slider
                  value={[rotation]}
                  onValueChange={([v]) => setRotation(v)}
                  min={-180}
                  max={180}
                  step={1}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleClose}
                disabled={updateProfileMutation.isPending}
              >
                <X size={16} className="mr-2" />
                {t("common.cancel")}
              </Button>

              <Button
                className="flex-1"
                onClick={handleSave}
                disabled={updateProfileMutation.isPending || !croppedAreaPixels}
              >
                <Check size={16} className="mr-2" />
                {updateProfileMutation.isPending
                  ? t("common.saving")
                  : t("common.save")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
