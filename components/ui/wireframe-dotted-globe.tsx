"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"

interface RotatingEarthProps {
  width?: number
  height?: number
  className?: string
}

export default function RotatingEarth({ width = 800, height = 600, className = "" }: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    if (!context) return

    const containerWidth = Math.min(width, window.innerWidth - 40)
    const containerHeight = Math.min(height, window.innerHeight - 100)
    const radius = Math.min(containerWidth, containerHeight) / 2.5

    const dpr = window.devicePixelRatio || 1
    canvas.width = containerWidth * dpr
    canvas.height = containerHeight * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${containerHeight}px`
    context.scale(dpr, dpr)

    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([containerWidth / 2, containerHeight / 2])
      .clipAngle(90)

    const path = d3.geoPath().projection(projection).context(context)

    const pointInPolygon = (point: [number, number], polygon: number[][]): boolean => {
      const [x, y] = point
      let inside = false
      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i]
        const [xj, yj] = polygon[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
          inside = !inside
        }
      }
      return inside
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pointInFeature = (point: [number, number], feature: any): boolean => {
      const geometry = feature.geometry
      if (geometry.type === "Polygon") {
        if (!pointInPolygon(point, geometry.coordinates[0])) return false
        for (let i = 1; i < geometry.coordinates.length; i++) {
          if (pointInPolygon(point, geometry.coordinates[i])) return false
        }
        return true
      } else if (geometry.type === "MultiPolygon") {
        for (const polygon of geometry.coordinates) {
          if (pointInPolygon(point, polygon[0])) {
            let inHole = false
            for (let i = 1; i < polygon.length; i++) {
              if (pointInPolygon(point, polygon[i])) { inHole = true; break }
            }
            if (!inHole) return true
          }
        }
        return false
      }
      return false
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const generateDotsInPolygon = (feature: any, dotSpacing = 16) => {
      const dots: [number, number][] = []
      const bounds = d3.geoBounds(feature)
      const [[minLng, minLat], [maxLng, maxLat]] = bounds
      const stepSize = dotSpacing * 0.08
      for (let lng = minLng; lng <= maxLng; lng += stepSize) {
        for (let lat = minLat; lat <= maxLat; lat += stepSize) {
          const point: [number, number] = [lng, lat]
          if (pointInFeature(point, feature)) dots.push(point)
        }
      }
      return dots
    }

    interface DotData { lng: number; lat: number }
    const allDots: DotData[] = []
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let landFeatures: any

    const render = () => {
      context.clearRect(0, 0, containerWidth, containerHeight)
      const currentScale = projection.scale()
      const scaleFactor = currentScale / radius

      // Radial gradient ocean — simulates a light source hitting a metallic sphere
      const cx = containerWidth / 2
      const cy = containerHeight / 2
      const oceanGrad = context.createRadialGradient(
        cx - currentScale * 0.28, cy - currentScale * 0.28, currentScale * 0.05,
        cx, cy, currentScale
      )
      oceanGrad.addColorStop(0,   "#1f1200")
      oceanGrad.addColorStop(0.5, "#0d0800")
      oceanGrad.addColorStop(1,   "#040200")
      context.beginPath()
      context.arc(cx, cy, currentScale, 0, 2 * Math.PI)
      context.fillStyle = oceanGrad
      context.fill()

      // Metallic rim — fresh path so it's always a clean circle
      const rimGrad = context.createLinearGradient(
        cx - currentScale, cy - currentScale,
        cx + currentScale, cy + currentScale
      )
      rimGrad.addColorStop(0,   "#2d1a00")
      rimGrad.addColorStop(0.3, "#c8960c")
      rimGrad.addColorStop(0.5, "#ffd700")
      rimGrad.addColorStop(0.7, "#c8960c")
      rimGrad.addColorStop(1,   "#2d1a00")
      context.beginPath()
      context.arc(cx, cy, currentScale, 0, 2 * Math.PI)
      context.strokeStyle = rimGrad
      context.lineWidth = 2 * scaleFactor
      context.globalAlpha = 0.85
      context.stroke()
      context.globalAlpha = 1

      if (landFeatures) {
        // Very faint dark-gold graticule
        const graticule = d3.geoGraticule()
        context.beginPath()
        path(graticule())
        context.strokeStyle = "#8b6200"
        context.lineWidth = 0.4 * scaleFactor
        context.globalAlpha = 0.18
        context.stroke()
        context.globalAlpha = 1

        // Land outlines — bright specular gold
        context.beginPath()
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        landFeatures.features.forEach((feature: any) => path(feature))
        context.strokeStyle = "#ffd700"
        context.lineWidth = 0.7 * scaleFactor
        context.globalAlpha = 0.65
        context.stroke()
        context.globalAlpha = 1

        // Dots — clipped to sphere, brightness varies with simulated light source
        allDots.forEach((dot) => {
          const projected = projection([dot.lng, dot.lat])
          if (!projected) return
          // Only render dots that fall inside the sphere circle
          const dx = projected[0] - cx
          const dy = projected[1] - cy
          if (Math.sqrt(dx * dx + dy * dy) > currentScale * 0.98) return
          // Brightness based on distance from simulated top-left light source
          const ldx = projected[0] - (cx - currentScale * 0.3)
          const ldy = projected[1] - (cy - currentScale * 0.3)
          const brightness = Math.max(0, Math.min(1, 1 - Math.sqrt(ldx * ldx + ldy * ldy) / (currentScale * 1.5)))
          context.beginPath()
          context.arc(projected[0], projected[1], 1.3 * scaleFactor, 0, 2 * Math.PI)
          context.fillStyle = brightness > 0.6 ? "#ffd700" : brightness > 0.3 ? "#c8960c" : "#7a5500"
          context.fill()
        })
      }
    }

    const loadWorldData = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(
          "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json"
        )
        if (!response.ok) throw new Error("Failed to load land data")
        landFeatures = await response.json()
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        landFeatures.features.forEach((feature: any) => {
          generateDotsInPolygon(feature, 16).forEach(([lng, lat]) => allDots.push({ lng, lat }))
        })
        render()
        setIsLoading(false)
      } catch {
        setError("Failed to load land map data")
        setIsLoading(false)
      }
    }

    const rotation = [0, 0]
    let autoRotate = true

    const rotationTimer = d3.timer(() => {
      if (autoRotate) {
        rotation[0] += 0.5
        projection.rotate(rotation as [number, number])
        render()
      }
    })

    const handleMouseDown = (event: MouseEvent) => {
      autoRotate = false
      const startX = event.clientX
      const startY = event.clientY
      const startRotation = [...rotation]

      const handleMouseMove = (e: MouseEvent) => {
        rotation[0] = startRotation[0] + (e.clientX - startX) * 0.5
        rotation[1] = Math.max(-90, Math.min(90, startRotation[1] - (e.clientY - startY) * 0.5))
        projection.rotate(rotation as [number, number])
        render()
      }

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
        setTimeout(() => { autoRotate = true }, 10)
      }

      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const newRadius = Math.max(radius * 0.5, Math.min(radius * 3, projection.scale() * (event.deltaY > 0 ? 0.9 : 1.1)))
      projection.scale(newRadius)
      render()
    }

    canvas.addEventListener("mousedown", handleMouseDown)
    canvas.addEventListener("wheel", handleWheel, { passive: false })

    loadWorldData()

    return () => {
      rotationTimer.stop()
      canvas.removeEventListener("mousedown", handleMouseDown)
      canvas.removeEventListener("wheel", handleWheel)
    }
  }, [width, height])

  if (error) {
    return (
      <div className={`dark flex items-center justify-center bg-card rounded-2xl p-8 ${className}`}>
        <div className="text-center">
          <p className="text-destructive font-semibold mb-2">Error loading Earth visualization</p>
          <p className="text-muted-foreground text-sm">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm">
          Loading globe…
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="block mx-auto"
        style={{ background: "transparent" }}
      />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-amber-500/50 px-3 py-1 rounded-full border border-amber-500/10 backdrop-blur-sm whitespace-nowrap">
        Drag to rotate · Scroll to zoom
      </div>
    </div>
  )
}
