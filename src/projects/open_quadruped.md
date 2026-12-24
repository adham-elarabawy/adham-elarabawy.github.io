---
title: OpenQuadruped
layout: layout.njk

description: An open-source 3D-printed quadrupedal robot dog with custom IK, gait planning, and ROS integration.
authors: ["Adham Elarabawy", "Maurice Rahme"]
date: 2020-12-02
category: Robotics
venue: Hardware
tags: ["robotics", "machine learning"]
video: /assets/projects/open_quadruped_demo.mp4
poster: /assets/projects/open_quadruped_demo-poster.jpg
image: /assets/projects/open_quadruped_demo-poster.jpg
featured: true
---

# OpenQuadruped

In 2020 I built a [3D-printed quadruped](https://github.com/adham-elarabawy/open-quadruped) with three servos per leg. A Jetson Nano plans the gait, and a Teensy uses inverse kinematics to translate foot positions into joint angles.

<div class="project-media">
  <video autoplay loop muted playsinline poster="/assets/projects/open_quadruped_demo-poster.jpg" aria-label="OpenQuadruped walking demo" style="width: 340px;">
    <source src="/assets/projects/open_quadruped_demo.mp4" type="video/mp4" />
  </video>
</div>

#### Inverse kinematics

I wanted to be able to tell the dog where to put its foot. The three motors in each leg would much prefer to be given angles.

Working out those angles from the position of the foot is the inverse kinematics problem. I’d offset a few of the joints to make the leg easier to build, which made the [derivation](/images/IK_Model.pdf) a little more involved.

<div class="project-media">
  <img src="/assets/projects/ik_demo.png" alt="3-DOF leg inverse kinematics geometry diagram" loading="lazy" decoding="async" style="width: 240px;" />
</div>

I wrote a small visualizer so I could move the foot around and see what the model did with the rest of the leg.

<div class="project-embed">
  <iframe src="https://www.youtube.com/embed/LBjqJVEXwhM" title="OpenQuadruped 3D inverse kinematics visualization tool" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

#### Mechanical design

I was considerably more comfortable writing the inverse kinematics for a leg than I was designing one. This became apparent shortly after I printed MK1.

A couple of revisions later, I was still dealing with backlash and too much torque on the joints. I spent the next month redesigning the legs, moving the actuators closer to the hips and reinforcing the servo mounts.

<div class="project-media">
  <img src="/assets/projects/OQ_SideView.png" alt="OpenQuadruped side view CAD rendering" loading="lazy" decoding="async" style="width: 440px;" />
</div>

#### Electronics

I designed a board to distribute power, control the twelve servos, and talk to the Jetson Nano over serial.

<div class="project-media">
  <img src="/assets/projects/OQ_electronics.png" alt="OpenQuadruped custom PCB and electronics layout" loading="lazy" decoding="async" style="width: 340px;" />
</div>

If you’re building your own, here’s how I wired mine.

<div class="project-media">
  <img src="/assets/projects/OQ_wiring_diagram.png" alt="OpenQuadruped complete wiring schematic" loading="lazy" decoding="async" style="width: 520px;" />
</div>

#### Software

The Jetson Nano plans the motion and a Teensy controls the motors. On Maurice Rahme’s advice, I used ROS to pass messages between the different processes. This made debugging the dog considerably easier.

Here’s how the ROS nodes fit together.

<div class="project-media">
  <img src="/assets/projects/OQ_node_infrastructure.png" alt="OpenQuadruped ROS node architecture diagram" loading="lazy" decoding="async" style="width: 600px;" />
</div>

#### Where to put four feet

Whether the dog is standing still or walking, the Jetson sends the Teensy four vectors. Each points from a hip to where I want that foot to be.

When the dog is standing, I can ask it to pitch forward, roll to one side, or shift its weight. The body inverse kinematics model works out where each foot needs to be relative to its hip for the feet to stay put as the body moves.

Walking is a little more involved. A reinforcement learning agent uses the IMU readings to adjust parameters like foot clearance. The path planner traces a foot’s path with a 12-point Bézier curve. The gait planner then decides how quickly the foot should move along each part of the curve.

Sampling the same trajectory at the same time for all four legs would make for a fairly peculiar walk. I offset each leg by a fraction of the stride period. Those offsets define the gait. I also rotate each trajectory about the vertical axis based on input from the controller, then sample it using the ROS clock.

The Teensy receives the four vectors over `rosserial` and runs the leg model four times. That gives me twelve joint angles. Some servos have farther to go than others, so I scale their speeds according to how far each has to move. This smooths out the motion of the body.

I run the Teensy as a single ROS node. The servo controller runs continuously, and incoming messages update its targets.

#### Working with Maurice

One of my favorite parts of building the dog was working with [Maurice Rahme](https://moribots.github.io/). I’m particularly grateful for his guidance on ROS. With twelve servos to debug, I had enough to worry about.

#### More information

The [repository](https://github.com/adham-elarabawy/open-quadruped) has the CAD files, board designs, and code. I also wrote up the [inverse kinematics for all twelve joints](/images/IK_Model.pdf), including the offsets.

A few demos, including a couple of early attempts at trotting before I tuned the gait.

* [Inverse Kinematics Demo 1](https://youtu.be/fMi5kvk-6Ek)
* [Inverse Kinematics Demo 2](https://youtu.be/GEAmn419laA)
* [Rudimentary Trot Gait (pre-tuning) 1](https://youtu.be/_3zA3F-i4RU)
* [Rudimentary Trot Gait (pre-tuning) 2](https://youtu.be/O10b29GVjn4)
* [Custom Matplotlib 3D Visualization Tool](https://youtu.be/LBjqJVEXwhM)
