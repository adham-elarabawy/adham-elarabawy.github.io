---
title: OpenStartracker
layout: layout.njk

description: An open-source 3D-printed star tracker with a motorized equatorial mount.
date: 2021-07-19
category: Robotics
venue: Hardware
tags: ["robotics", "machine learning"]
video: /assets/projects/open_startracker_demo.mp4
poster: /assets/projects/open_startracker_demo-poster.jpg
image: /assets/projects/open_startracker_demo-poster.jpg
---

# OpenStartracker

<div class="project-media">
  <video autoplay loop muted playsinline poster="/assets/projects/open_startracker_demo-poster.jpg" aria-label="OpenStartracker motorized equatorial mount demo" style="width: 340px;">
    <source src="/assets/projects/open_startracker_demo.mp4" type="video/mp4" />
  </video>
</div>

#### What is this?

I created OpenStartracker in an effort to provide a lower-cost, open-source, machine-learning compatible solution to long-exposure astrophotography. It supports full automatic latitude calibration, polaris alignment, & object tracking via onboard computer vision.

#### How does it work?

Typically, long-exposure astrophotography solutions for DSLR camera (sold for >$300) work by rotating at exactly the speed of the earth's rotation about the polar axis. [This video](https://www.youtube.com/watch?v=WpmGi8DHu4c) explains the math behind this rotation very intuitively. However, in order for this rotation to properly compensate for earth's rotation, it has to first be aligned with the polar axis (about polaris), which is based on your latitude.

This latitude alignment is usually manually done via an equatorial mount, which just points the rotating base up at the north star. Given that latitude can be easily derived from gps location, I wanted to motorize + automate this latitude alignment as well using an iOS application + IMU sensor embedded in the design.

#### Mechanical Design

You can get access to the open-source mechanical design [via OnShape](https://cad.onshape.com/documents/eb5985eb85492b87b2d7116d/w/8a4f6561f5f12bc6eb17cdf7/e/3c6ea5c35ddcd26be48681a4), which I designed this project on.
