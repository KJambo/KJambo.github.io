---
title: "3D Game Devlog: My First Week with AI"
description: A web developer tries to make 3D game characters with AI. TripoSG, building in parts, Blender code, and finally Tripo.
date: 2026-11-27
lang: en
key: devlog-01
draft: false
---

Hi there. I'm a developer with a web development background and no game development experience at all.

All I had was one graphics card (RTX 4060, 8GB VRAM), one Claude subscription, and the cheapest GPT subscription.

So I decided to start by testing what I thought would be the biggest problem: making game characters. Once I could make characters of decent quality, I planned to start building the game for real.

But along the way I hit some limits. (Of course, it might just be my lack of skill. If you have any tips, I'd really appreciate it if you shared them!) In this post I want to walk through those tests.

---

The original plan was to take concept art generated with GPT, turn it into a 3D model, and get that model moving inside a game.

## Attempt 1: TripoSG

![Concept art and the gray 3D model TripoSG made, from the front, three-quarter, side and back](../../ko/devlog-01/v1_s42_model_views.png)

TripoSG is a free, open-source AI model that makes a 3D shape from a single image. It runs on my PC (RTX 4060), so I started with it. The catch is that it only makes the shape, with no color.

I was pretty surprised by the result. I only gave it one image, and it still got the hat, the nose, the beard, even the pouch on the belt. I figured all that was left was to paint it.

![The gnome model painted with colors from the front image, seen from the side](../../ko/devlog-01/first_triposg_side.png)

The first attempt at coloring was a mess. The colors were blotchy and it was hard to even tell what was what.

![Front, side and back reference images drawn by AI](../../ko/devlog-01/color_test2_refs.png)

![The model painted with colors taken from the reference images, from four directions](../../ko/devlog-01/color_test2_model.png)

I thought maybe the front image just didn't have any information about the sides and back, so I had AI draw side and back views too, and took colors from whichever image matched the direction. It got a little better, but it was still blotchy.

![The gnome model painted in flat colors along its outline, from several directions](../../ko/devlog-01/colored_final_views.png)

![Close-ups of the painted gnome's face](../../ko/devlog-01/colored_final_faces.png)

Next, I decided the real problem was that the AI-drawn images and the model's shape didn't line up, so I drew the color regions directly over the model's outline. The blotches were gone, but a white band appeared on the back of the hat and the edges on the sides looked off.

![Six-view images MV-Adapter drew by looking at the 3D model](../../ko/devlog-01/mvadapter_views.png)

So I thought, why not have the images drawn from the model's shape in the first place? I tried MV-Adapter, which looks at a 3D model and draws it from six directions. The images themselves came out pretty clean.

![Several versions of the gnome model painted with MV-Adapter's images](../../ko/devlog-01/mvadapter_result.png)

Painting with these images gave the most convincing result so far, but this time the back of the hat turned skin-colored.

Every fix made things a little better, but it was never good enough to use in a game.

---

## Attempt 2: Splitting it into parts

I figured the colors kept bleeding into the wrong places because one character had too many colors mixed together. A single part only has one or two colors (red for the hat, skin for the face, blue for the clothes), so making each part separately should make painting easier too.

![Images of each part and the 3D models made from them](../../ko/devlog-01/parts_all_check.png)

So I generated separate images for the hat, face, mustache, beard, torso, arms, legs and pouch, made a shape for each part with TripoSG, and painted each one with MV-Adapter.

Looked at one by one, the parts were pretty clean. The blotches I got when painting the whole thing at once were almost gone. The face, though, had the entire back of the head painted black. It seemed the AI understood the eye mask as a hood wrapping around the whole head.

![The concept art and the model assembled from parts](../../ko/devlog-01/assembly_compare_B.png)

Then I measured the position and size of each part from the full image and put them together.

![The assembled model turned around in 12 directions](../../ko/devlog-01/assembly_full2_turn.png)

But once assembled, the arms and hat were rotated in odd directions. Looking at a part on its own, the AI couldn't tell which way was the front, and the attach positions were off too.

Each part got better on its own, but because they were made separately, the mismatch between parts actually got worse.

---

## Attempt 3: Building it from scratch in Blender

The image-to-3D models kept going wrong somewhere, and the colors never came out right. So this time I skipped those models entirely and tested what would happen if I sculpted everything from scratch in Blender. I also switched to a mage character and built the model using nothing but Blender Python code.

![Mage concept art](../../ko/devlog-01/mage_concept.png)

First, I set shared rules based on the concept art: how to map pixel positions in the image to 3D coordinates, the region for each body part, a color palette, and so on. Then seven Claude agents each took one part (face, hair, hat, cape, coat, arms, legs) and worked at the same time. No downloaded models or textures. They joined basic shapes like spheres and tubes in code, then smushed them like clay to build the forms.

Every time they made a change, the agents rendered their part and looked at a comparison image with the outlines of the concept art and the render overlaid. They also checked scores for how much the outlines overlapped and how different the colors were, and repeated the cycle of fixing the two or three most visible differences 6 to 12 times per part. The order was outline first, then details, then color last.

![The mage model built with Blender code, front view](../../ko/devlog-01/mage_front.png)

![The mage model built with Blender code, three-quarter view](../../ko/devlog-01/mage_threequarter.png)

The front outline was the closest match so far. But looking closely, the fingers were in odd positions, and the structure and textures were very simple. The material looked like shiny plastic, far from the soft clay feel of the concept art.

Since the only scoring criteria were outline and color, the parts nobody scored, like fingers and texture, didn't improve no matter how many times they iterated. In the end, I decided this couldn't be used in a game either.

---

## Attempt 4: I finally paid for Tripo

![The Blender code version and two Tripo results compared from several angles](../../ko/devlog-01/mage_compare_tripo.png)

I felt like I'd tried almost everything I could do for free, so as a last step I put the same mage image into Tripo, a paid service.

The result was the best of everything I'd tried. Shape and color came out in one go, and the sides and back looked natural. The coloring problem I'd been stuck on since Attempt 1 simply went away. It also does some rigging (adding a skeleton), though I haven't tested that with enough different motions yet.

---

## Why was it so hard?

Looking back, I think it came down to how hard it was to make an answer key.

With code, tests are the answer key, and AI just iterates until they pass. To improve 3D accuracy by iterating, you also need criteria to score what's right, but all I had were 2D images.

I once saw someone build a city in 3D, and that looked much easier. Buildings are mostly rectangles and the ground is flat, so once you set lengths and rules, the right answer is clear. Characters are different: angles and depth don't really show in a single image. Even when I had AI draw multiple views, they were each a little different, and if I only gave it the front, the AI made up the rest.

So turning images into 3D was much harder than I expected. I'm still wondering whether scoring against something like video, where the angles connect continuously, might work better.

---

## What's next

- Testing rigging and animation on the character made with Tripo
- Once the characters are in decent shape, starting on the game for real

If you've tried making 3D characters with AI, let me know what worked for you on X ([@jambostudiodev](https://x.com/jambostudiodev)). It would be a huge help. See you in the next devlog!
