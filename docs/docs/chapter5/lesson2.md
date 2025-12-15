# Lesson 2: Implementing Basic AI for Physical Interaction

Once your robotics platform is set up, the next step is to imbue it with intelligence to interact with the physical world. This lesson covers fundamental AI concepts and algorithms suitable for beginners, focusing on bringing your hardware to life.

## Simple Behavioral Control (e.g., Obstacle Avoidance using Sensors)

One of the most common and foundational behaviors for a mobile robot is obstacle avoidance. This demonstrates how sensory input can directly drive physical action.

-   **Principle:** The robot uses proximity sensors (ultrasonic, infrared, or even simple bump sensors) to detect objects in its path. If an object is detected within a certain range, the robot executes a predefined evasive maneuver (e.g., stop, back up, turn).
-   **Algorithm (Example with Ultrasonic Sensor):**
    1.  **Sense:** Read distance from ultrasonic sensor.
    2.  **Decide:**
        -   If `distance < threshold`: obstacle detected.
        -   Else: path is clear.
    3.  **Act:**
        -   If obstacle detected: `stop_motors()`, `turn_right_for_a_short_time()`, then `move_forward()`. (Or `back_up()`, `turn_left()`, etc. – the behavior can be refined).
        -   If path clear: `move_forward()`.
-   **Implementation Considerations:**
    -   **Sensor Placement:** Multiple sensors can provide a wider field of view.
    -   **Threshold Tuning:** Adjusting the `threshold` value is crucial for effective avoidance without being overly cautious or too late.
    -   **Evasive Maneuvers:** Simple turn-and-go is a start; more complex robots might plan alternative paths.
-   **Reactive vs. Deliberative:** This is a reactive behavior – the robot responds directly to current sensor readings without complex planning or an internal map of the environment.

## Introduction to Computer Vision for Object Detection (OpenCV Basics)

Computer vision allows a Physical AI to "see" and interpret its surroundings using cameras. OpenCV (Open Source Computer Vision Library) is a powerful tool for this.

-   **Image Acquisition:** The first step is to capture an image or video stream from a camera connected to your platform (e.g., USB webcam on a Raspberry Pi).
-   **Basic Image Processing:**
    -   **Grayscale Conversion:** Converting a color image to grayscale simplifies processing by reducing data from three channels (RGB) to one.
    -   **Thresholding:** Converting a grayscale image to a binary image (black and white) by setting a pixel to white if its intensity is above a threshold, and black otherwise. Useful for isolating objects.
    -   **Color Filtering (HSV):** For detecting objects of a specific color, converting the image to HSV (Hue, Saturation, Value) color space is more robust than RGB. You can then define a range of HSV values to isolate your target color.
-   **Contour Detection:** After processing, you can find contours (boundaries) of objects in the binary or filtered image. Contours can be used to identify shapes, calculate areas, and determine object positions.
-   **Example (Detecting a Red Object):**
    1.  Capture frame from camera.
    2.  Convert RGB frame to HSV.
    3.  Define `lower_red` and `upper_red` HSV bounds.
    4.  Create a mask (binary image) where only red pixels are white.
    5.  Find contours in the mask.
    6.  Iterate through contours: if a contour is large enough, it's likely your red object. Calculate its centroid to get its (x, y) position.

## Using Machine Learning for Simple Decision-Making

While complex deep learning models require significant computational power, simple machine learning techniques can be deployed on embedded platforms for decision-making.

-   **Supervised Learning for Classification:**
    -   **Concept:** Train a model to classify sensor data into categories. For example, classify environmental sensor readings as "too hot," "too cold," or "just right" to control a fan.
    -   **Example: Decision Tree:** A simple decision tree can be trained on a small dataset of temperature/humidity readings mapped to desired fan speeds. The trained model can then be implemented with `if-else` statements on a microcontroller.
    -   **Data Collection:** For a simple project, you might manually collect data: e.g., "if temp=25C, humidity=60%, then fan=medium."
-   **Reinforcement Learning (Basic Concepts):** While full DRL is advanced, you can implement very basic RL concepts. For instance, a robot could learn optimal turns for obstacle avoidance by giving it "rewards" for moving forward and "penalties" for bumping into things, gradually adjusting its turning angles through a simple lookup table or Q-learning.

Implementing these basic AI components will allow your Physical AI to perceive its world and respond intelligently, forming the building blocks for more complex and autonomous behaviors.

In our final lesson, we will put these concepts into practice by building a simple vision-guided robot project.