import cv2
from preprocess import crop_largest_leaf

# Change this to any image you want to test
IMAGE_PATH = "test.jpg"

cropped = crop_largest_leaf(IMAGE_PATH)

if cropped is None:
    print("Image not found!")
else:
    cv2.imshow("Cropped Leaf", cropped)
    cv2.waitKey(0)
    cv2.destroyAllWindows()

    cv2.imwrite("cropped_leaf.jpg", cropped)
    print("✅ Cropped image saved as cropped_leaf.jpg")