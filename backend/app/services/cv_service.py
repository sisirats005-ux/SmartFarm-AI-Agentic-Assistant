import cv2
import numpy as np

class CVService:
    @staticmethod
    def analyze_leaf_image(image_bytes: bytes) -> dict:
        """Processes raw leaf image bytes to detect spot counts, brown patches, and health indices using OpenCV."""
        # Convert bytes to numpy array
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            return {
                "leaf_detected": False,
                "spot_count": 0,
                "spot_percentage": 0.0,
                "chlorosis_percentage": 0.0,
                "severity_index": "UNKNOWN"
            }

        # Get size
        height, width, _ = img.shape
        total_pixels = height * width

        # Convert to HSV color space for leaf and spot segmentation
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)

        # 1. Segment healthy green areas of the leaf
        # Green color range: H in [35, 85], S in [40, 255], V in [40, 255]
        lower_green = np.array([35, 40, 40])
        upper_green = np.array([85, 255, 255])
        green_mask = cv2.inRange(hsv, lower_green, upper_green)
        green_pixels = cv2.countNonZero(green_mask)

        # 2. Segment yellow/chlorotic spots (Chlorosis)
        # Yellow color range: H in [15, 35], S in [40, 255], V in [40, 255]
        lower_yellow = np.array([15, 40, 40])
        upper_yellow = np.array([35, 255, 255])
        yellow_mask = cv2.inRange(hsv, lower_yellow, upper_yellow)
        yellow_pixels = cv2.countNonZero(yellow_mask)

        # 3. Segment brown patches / necrotic spots
        # Brown color range: H in [5, 18], S in [50, 255], V in [30, 200]
        lower_brown = np.array([5, 50, 30])
        upper_brown = np.array([18, 255, 200])
        brown_mask = cv2.inRange(hsv, lower_brown, upper_brown)
        brown_pixels = cv2.countNonZero(brown_mask)

        # Find contours of damaged areas (yellow + brown) to estimate spot count
        damage_mask = cv2.bitwise_or(yellow_mask, brown_mask)
        contours, _ = cv2.findContours(damage_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        # Filter tiny noise spots
        valid_spots = [c for c in contours if cv2.contourArea(c) > 15]
        spot_count = len(valid_spots)

        # Ratios
        spot_percentage = round((brown_pixels / total_pixels) * 100, 2)
        chlorosis_percentage = round((yellow_pixels / total_pixels) * 100, 2)
        
        # Estimate overall severity rating
        total_damage_percentage = spot_percentage + chlorosis_percentage
        if total_damage_percentage < 2.0:
            severity = "MILD"
        elif total_damage_percentage < 8.0:
            severity = "MODERATE"
        else:
            severity = "SEVERE"

        return {
            "leaf_detected": True,
            "spot_count": spot_count,
            "spot_percentage": spot_percentage,
            "chlorosis_percentage": chlorosis_percentage,
            "severity_index": severity,
            "processed_dimensions": f"{width}x{height}"
        }
