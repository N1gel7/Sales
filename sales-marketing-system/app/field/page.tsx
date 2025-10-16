"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Camera, MapPin, Upload, CheckCircle2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function FieldViewPage() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [photos, setPhotos] = useState<File[]>([])
  const [submitted, setSubmitted] = useState(false)

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPhotos(Array.from(e.target.files))
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Here you would send the data to your backend
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setPhotos([])
      setLocation(null)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-balance">Field Operations</h1>
            <p className="text-muted-foreground mt-2 text-pretty leading-relaxed">
              Log your client visits, upload photos, and track your location
            </p>
          </div>

          {submitted && (
            <Card className="border-green-500 bg-green-50 dark:bg-green-950">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                  <p className="font-semibold text-green-900 dark:text-green-100">Visit logged successfully!</p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Log Client Visit</CardTitle>
              <CardDescription>Record details of your field visit</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="client-name">Client Name</Label>
                  <Input id="client-name" placeholder="Enter client name" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visit-notes">Visit Notes</Label>
                  <Textarea
                    id="visit-notes"
                    placeholder="Describe your visit, client feedback, and next steps..."
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Button type="button" variant="outline" className="w-full bg-transparent" onClick={getLocation}>
                    <MapPin className="h-4 w-4 mr-2" />
                    {location
                      ? `Location captured: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
                      : "Capture Current Location"}
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="photos">Photos</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="photos"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => document.getElementById("photos")?.click()}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      {photos.length > 0 ? `${photos.length} photo(s) selected` : "Upload Photos"}
                    </Button>
                  </div>
                  {photos.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {photos.map((photo, index) => (
                        <div key={index} className="relative aspect-square rounded-lg overflow-hidden border">
                          <img
                            src={URL.createObjectURL(photo) || "/placeholder.svg"}
                            alt={`Upload ${index + 1}`}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <Upload className="h-4 w-4 mr-2" />
                  Submit Visit Report
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Visits</CardTitle>
              <CardDescription>Your latest field activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { client: "ABC Corp", date: "Today, 2:30 PM", location: "Downtown Office" },
                  { client: "XYZ Industries", date: "Today, 10:15 AM", location: "Industrial Park" },
                  { client: "Tech Solutions", date: "Yesterday, 4:00 PM", location: "Tech Hub" },
                ].map((visit, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-lg border">
                    <div className="flex-1">
                      <h4 className="font-semibold">{visit.client}</h4>
                      <p className="text-sm text-muted-foreground">{visit.date}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {visit.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
