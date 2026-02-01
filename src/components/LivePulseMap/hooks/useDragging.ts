import { useState, useEffect, RefObject } from "react";
import { Zone } from "@/data/mockData";
import { DragState, ZonePositions } from "../types";

const STORAGE_KEY = "rta-zone-positions";

export const useDragging = (zones: Zone[], containerRef: RefObject<HTMLDivElement>) => {
  const [zonePositions, setZonePositions] = useState<ZonePositions>({});
  const [dragging, setDragging] = useState<DragState | null>(null);

  // Initialize positions from localStorage or zone data
  useEffect(() => {
    const savedPositions = localStorage.getItem(STORAGE_KEY);
    if (savedPositions) {
      try {
        setZonePositions(JSON.parse(savedPositions));
        return;
      } catch (e) {
        console.error("Failed to parse saved positions", e);
      }
    }
    
    // Fallback to initial positions
    const initialPositions: ZonePositions = {};
    zones.forEach(zone => {
      initialPositions[zone.id] = { x: zone.coordinates.x, y: zone.coordinates.y };
    });
    setZonePositions(initialPositions);
  }, [zones]);

  // Save positions to localStorage whenever they change
  useEffect(() => {
    if (Object.keys(zonePositions).length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(zonePositions));
    }
  }, [zonePositions]);

  const handleMouseDown = (e: React.MouseEvent, zoneId: string) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const currentPos = zonePositions[zoneId] || { x: 50, y: 50 };
    const offsetX = (e.clientX - rect.left) / rect.width * 100 - currentPos.x;
    const offsetY = (e.clientY - rect.top) / rect.height * 100 - currentPos.y;
    
    setDragging({ id: zoneId, offsetX, offsetY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, (e.clientX - rect.left) / rect.width * 100 - dragging.offsetX));
    const y = Math.max(5, Math.min(95, (e.clientY - rect.top) / rect.height * 100 - dragging.offsetY));
    
    setZonePositions(prev => ({
      ...prev,
      [dragging.id]: { x, y }
    }));
  };

  const handleMouseUp = () => {
    if (dragging) {
      // Save to localStorage when drag ends
      localStorage.setItem(STORAGE_KEY, JSON.stringify(zonePositions));
    }
    setDragging(null);
  };

  return {
    zonePositions,
    dragging,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp
  };
};
