# Lesson 3: Project: A Simple Vision-Guided Robot

This lesson will guide you through the process of building a simple robot that can follow a colored object using a camera. This project integrates concepts from computer vision, basic control, and hardware interaction, providing a hands-on experience in Physical AI.

## Project Goal

Build a mobile robot that can detect and follow a specific colored object (e.g., a red ball) by adjusting its movement based on the object's position in the camera's field of view.

## Hardware Setup

For this project, a Raspberry Pi-based platform is recommended due to its processing power for computer vision and ease of interfacing with cameras and motors.

-   **Mobile Robot Chassis:** A simple two-wheeled chassis with castor wheel (or two castor wheels) for balance.
-   **Motors:** Two DC geared motors to drive the wheels.
-   **Motor Driver:** An H-bridge motor driver module (e.g., L298N) to control the speed and direction of the DC motors from the Raspberry Pi.
-   **Controller:** Raspberry Pi (e.g., Pi 3, 4, or Zero 2 W for lower cost/power) with power supply.
-   **Camera:** A USB webcam or Raspberry Pi Camera Module.
-   **Power Source:** A portable battery pack (e.g., 5V USB power bank for Pi, separate battery for motors if needed via motor driver).
-   **Connecting Wires:** Jumper wires.

**Assembly Steps:**
1.  Assemble the robot chassis.
2.  Mount the DC motors and wheels.
3.  Mount the Raspberry Pi and camera onto the chassis. Ensure the camera has a clear, forward-facing view.
4.  Connect the DC motors to the motor driver.
5.  Connect the motor driver's control pins to appropriate GPIO pins on the Raspberry Pi.
6.  Connect the motor driver's power input to its power source (can be shared with Pi if power bank is sufficient, or separate for motors).
7.  Connect the camera to the Raspberry Pi (USB for webcam, CSI ribbon for Pi Camera Module).

## Software Implementation

The core logic will involve using Python with OpenCV for vision and controlling GPIO pins for motor movement.

### 1. Raspberry Pi Setup

-   Install Raspberry Pi OS.
-   Ensure Python 3 is installed.
-   Install necessary libraries:
    ```bash
    sudo apt-get update
    sudo apt-get upgrade
    sudo apt-get install python3-opencv # For OpenCV
    pip3 install RPi.GPIO # For controlling GPIO pins
    ```

### 2. Motor Control Logic (`robot_motors.py`)

Create a Python script to abstract motor control functions.

```python
import RPi.GPIO as GPIO
import time

# Motor 1 (Left)
MOTOR1_IN1 = 17 # GPIO pin for IN1
MOTOR1_IN2 = 18 # GPIO pin for IN2
MOTOR1_ENA = 27 # GPIO pin for ENA (PWM)

# Motor 2 (Right)
MOTOR2_IN3 = 22 # GPIO pin for IN3
MOTOR2_IN4 = 23 # GPIO pin for IN4
MOTOR2_ENB = 24 # GPIO pin for ENB (PWM)

# Setup GPIO
GPIO.setmode(GPIO.BCM)
GPIO.setup([MOTOR1_IN1, MOTOR1_IN2, MOTOR1_ENA, MOTOR2_IN3, MOTOR2_IN4, MOTOR2_ENB], GPIO.OUT)

# Setup PWM for speed control
pwm_a = GPIO.PWM(MOTOR1_ENA, 1000) # 1000 Hz
pwm_b = GPIO.PWM(MOTOR2_ENB, 1000)
pwm_a.start(0)
pwm_b.start(0)

def set_motor_speed(motor_pwm, speed):
    motor_pwm.ChangeDutyCycle(speed)

def move_forward(speed=50):
    GPIO.output(MOTOR1_IN1, GPIO.HIGH)
    GPIO.output(MOTOR1_IN2, GPIO.LOW)
    GPIO.output(MOTOR2_IN3, GPIO.HIGH)
    GPIO.output(MOTOR2_IN4, GPIO.LOW)
    set_motor_speed(pwm_a, speed)
    set_motor_speed(pwm_b, speed)

def move_backward(speed=50):
    GPIO.output(MOTOR1_IN1, GPIO.LOW)
    GPIO.output(MOTOR1_IN2, GPIO.HIGH)
    GPIO.output(MOTOR2_IN3, GPIO.LOW)
    GPIO.output(MOTOR2_IN4, GPIO.HIGH)
    set_motor_speed(pwm_a, speed)
    set_motor_speed(pwm_b, speed)

def turn_left(speed=50):
    GPIO.output(MOTOR1_IN1, GPIO.LOW)
    GPIO.output(MOTOR1_IN2, GPIO.HIGH) # Left motor backward
    GPIO.output(MOTOR2_IN3, GPIO.HIGH)
    GPIO.output(MOTOR2_IN4, GPIO.LOW) # Right motor forward
    set_motor_speed(pwm_a, speed)
    set_motor_speed(pwm_b, speed)

def turn_right(speed=50):
    GPIO.output(MOTOR1_IN1, GPIO.HIGH) # Left motor forward
    GPIO.output(MOTOR1_IN2, GPIO.LOW)
    GPIO.output(MOTOR2_IN3, GPIO.LOW)
    GPIO.output(MOTOR2_IN4, GPIO.HIGH) # Right motor backward
    set_motor_speed(pwm_a, speed)
    set_motor_speed(pwm_b, speed)

def stop_motors():
    GPIO.output(MOTOR1_IN1, GPIO.LOW)
    GPIO.output(MOTOR1_IN2, GPIO.LOW)
    GPIO.output(MOTOR2_IN3, GPIO.LOW)
    GPIO.output(MOTOR2_IN4, GPIO.LOW)
    set_motor_speed(pwm_a, 0)
    set_motor_speed(pwm_b, 0)

def cleanup():
    pwm_a.stop()
    pwm_b.stop()
    GPIO.cleanup()

# Example usage (for testing)
if __name__ == "__main__":
    try:
        move_forward()
        time.sleep(2)
        turn_left()
        time.sleep(1)
        stop_motors()
        time.sleep(1)
    except KeyboardInterrupt:
        pass
    finally:
        cleanup()
```

### 3. Vision-Guided Control Logic (`vision_follower.py`)

This script will capture video, detect a color, and control the robot.

```python
import cv2
import numpy as np
import time
import robot_motors # Import your motor control script

# Define the color range to detect (e.g., red in HSV)
# These values might need tuning based on your specific object and lighting
lower_color = np.array([0, 100, 100]) # Example: Lower bound for red
upper_color = np.array([10, 255, 255]) # Example: Upper bound for red
# If red object is closer to the other end of hue spectrum, add a second range
# lower_red2 = np.array([160, 100, 100])
# upper_red2 = np.array([180, 255, 255])

# Initialize camera
cap = cv2.VideoCapture(0) # 0 for default camera, might be 1 or -1 on some systems
if not cap.isOpened():
    print("Error: Could not open video stream.")
    exit()

frame_width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
center_x = frame_width // 2
deadzone = 50 # Pixels around center_x where robot moves straight
speed = 40 # Motor speed (0-100)
turn_speed = 30 # Turning speed

print("Starting vision-guided robot. Press Ctrl+C to stop.")

try:
    while True:
        ret, frame = cap.read()
        if not ret:
            print("Error: Could not read frame.")
            break

        # Convert frame to HSV color space
        hsv_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)

        # Create a mask for the specified color
        mask = cv2.inRange(hsv_frame, lower_color, upper_color)
        # If using a second red range:
        # mask2 = cv2.inRange(hsv_frame, lower_red2, upper_red2)
        # mask = cv2.bitwise_or(mask1, mask2)

        # Remove small noise and fill small holes
        mask = cv2.erode(mask, None, iterations=2)
        mask = cv2.dilate(mask, None, iterations=2)

        # Find contours in the mask
        contours, _ = cv2.findContours(mask.copy(), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

        object_present = False
        if len(contours) > 0:
            # Find the largest contour
            c = max(contours, key=cv2.contourArea)
            if cv2.contourArea(c) > 500: # Filter small noise
                object_present = True
                M = cv2.moments(c)
                if M["m00"] > 0: # Avoid division by zero
                    cx = int(M["m10"] / M["m00"])
                    cy = int(M["m01"] / M["m00"])

                    # Draw a circle on the object's centroid
                    cv2.circle(frame, (cx, cy), 5, (0, 255, 0), -1)
                    # Draw a rectangle around the object
                    x, y, w, h = cv2.boundingRect(c)
                    cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 2)

                    # Control logic based on object's x-position
                    if cx < center_x - deadzone:
                        print("Turning Left")
                        robot_motors.turn_left(turn_speed)
                    elif cx > center_x + deadzone:
                        print("Turning Right")
                        robot_motors.turn_right(turn_speed)
                    else:
                        print("Moving Forward")
                        robot_motors.move_forward(speed)
            else:
                object_present = False

        if not object_present:
            print("Object not detected, stopping.")
            robot_motors.stop_motors()

        # Display the frame (optional, for debugging on a connected screen)
        # cv2.imshow("Frame", frame)
        # cv2.imshow("Mask", mask)

        # Wait for 1ms or until 'q' is pressed
        # if cv2.waitKey(1) & 0xFF == ord('q'):
        #     break

except KeyboardInterrupt:
    print("Program interrupted by user.")
finally:
    print("Cleaning up...")
    robot_motors.stop_motors()
    robot_motors.cleanup()
    cap.release()
    cv2.destroyAllWindows()
    print("Cleanup complete.")

```

## Testing and Debugging

1.  **Test Motor Control:** Run `python3 robot_motors.py` to ensure your motors move correctly.
2.  **Test Camera and Color Detection:** Comment out motor control lines in `vision_follower.py` initially. Run the script and use `cv2.imshow` to verify that your camera is working and that the color detection mask accurately highlights your target object. Tune `lower_color` and `upper_color` values as needed.
3.  **Integrate and Test:** Once vision and motors are working independently, run `python3 vision_follower.py` with your robot.
4.  **Tune Parameters:** Adjust `speed`, `turn_speed`, `deadzone`, and the `cv2.contourArea(c) > 500` threshold for optimal robot behavior.

This project provides a fundamental understanding of how to combine computer vision with physical control to create an interactive Physical AI system. From here, you can expand by adding more complex object detection, multiple object tracking, or even basic navigation.

This concludes Chapter 5 and the entire Physical AI Book. Congratulations on making it this far! We hope this book has provided you with a comprehensive understanding and practical insights into the exciting world of Physical AI.