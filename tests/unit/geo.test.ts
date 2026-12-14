import { describe, expect, it } from "vitest";
import { BOOKING_LOCATION_RADIUS_METERS, calculateDistanceMeters, parseGpsCoordinates } from "../../src/lib/utils/geo";

describe("booking GPS guard", () => {
  it("uses a 20 metre booking radius", () => {
    expect(BOOKING_LOCATION_RADIUS_METERS).toBe(20);
  });

  it("accepts valid coordinates and rejects missing or out-of-range coordinates", () => {
    expect(parseGpsCoordinates("30.9001", "29.5678")).toEqual({ latitude: 30.9001, longitude: 29.5678 });
    expect(parseGpsCoordinates(null, null)).toBeNull();
    expect(parseGpsCoordinates("", "29.5678")).toBeNull();
    expect(parseGpsCoordinates(91, 29)).toBeNull();
    expect(parseGpsCoordinates(30, 181)).toBeNull();
  });

  it("calculates nearby and out-of-radius points in metres", () => {
    const latitude = 30;
    const longitude = 31;
    expect(calculateDistanceMeters(latitude, longitude, latitude + 0.00009, longitude)).toBeLessThanOrEqual(20);
    expect(calculateDistanceMeters(latitude, longitude, latitude + 0.00025, longitude)).toBeGreaterThan(20);
  });
});
