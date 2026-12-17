var GUIDES = String.raw`
# FixWise repair guides. You can edit this file in Android Studio.
#
# @item id | name | typical life in years
# @care months | regular job
# @problem id | title | extra search words
# !! danger shown before the checks (optional)
# ? a question the user answers. "Yes" opens the fix written under it.
# > fix title | level (1 = do it yourself, 2 = needs tools and care, 3 = technician) | minutes | tools | parts
# ! warning for this fix (optional)
# - one step
# ~ picture id | caption: shows a picture under the step above it (pictures are in pictures.js)

@item car | Car | 15
@care 1 | Check tyre pressure, engine oil and coolant level
@care 12 | Change engine oil and filter
@care 12 | Check brake pads and brake fluid
@care 24 | Test the battery

@problem car_start | Will not start | battery dead clicking crank engine ignition starter self
!! Put the car in Park or neutral with the handbrake on. Keep hands, hair and sleeves away from belts and fans.
? Are the dashboard lights dim, or do you hear fast clicking when you turn the key?
> Jump-start the battery | 2 | 20 | Jump cables, a second car with the same battery voltage, gloves | New battery if it goes flat again
! Never jump-start a battery that is cracked, leaking or frozen. Batteries give off gas that can explode, so keep flames and cigarettes away.
- Check your owner's manual first. Some cars, and all hybrid and electric cars, have their own jump-start points or rules.
- Park the cars close but not touching. Switch both off.
- Clip red to the + of the flat battery, then the other red to the + of the good battery.
- Clip black to the − of the good battery. Clip the last black to bare metal on the engine of the dead car, away from the battery.
~ jump | Clip in order 1 to 4. The last black clip goes on bare engine metal, not on the flat battery.
- Start the good car, wait 5 minutes, then try the dead car.
- Once it starts, remove the cables in reverse order and drive for at least 30 minutes.
- Have the battery tested. Most last 3 to 5 years.
? Are the battery terminals loose, or covered in white or green powder?
> Clean and tighten the terminals | 2 | 20 | Spanner, old toothbrush, baking soda, water, gloves, safety glasses | Terminal clamp if broken
! Take the black (−) clamp off first and put it back last. This prevents a short circuit.
- Switch the car off and take out the key. Find any radio code you may need later.
- Loosen and remove the black (−) clamp, then the red (+) clamp.
~ terminals | Black (−) comes off first and goes back on last.
- Mix a spoon of baking soda in a cup of water. Scrub the posts and clamps until clean, then dry them.
- Fit the red clamp first, then the black. Tighten until they cannot turn by hand.
- Try to start the car.
? Does the engine turn over normally but never fire up?
> Check fuel, key and fuses | 1 | 15 | Owner's manual, torch | Matching fuse
! If you smell petrol, stop. Do not try to start the car again and keep flames away.
- Check the fuel gauge. Gauges can stick, so add a little fuel if you are not sure.
- Look for a flashing key or lock light. Try your spare key, because an immobiliser may not be reading this one.
- Use the manual to find the fuel pump and ignition fuses. Replace a blown one with the same amp number only.
~ fuse | Look through the fuse's window. A gap in the metal strip means it has blown.
- Still nothing? A mechanic needs to test the fuel pump, spark and sensors.

@problem car_hot | Engine overheating | temperature steam coolant radiator hot
!! Stop somewhere safe and switch the engine off. Never open a hot radiator cap: boiling coolant can burn you badly. Wait at least 30 minutes.
? With the engine fully cold, is the coolant below the MIN mark?
> Top up the coolant | 1 | 15 | Gloves, funnel | Coolant of the type in your manual
! Only open the cap when the engine is completely cold. Coolant is poisonous to children and pets.
- Wrap a cloth around the cap and open it slowly.
- Fill to between MIN and MAX with the right coolant. Clean water is acceptable in an emergency to reach a garage.
~ coolant | Keep the level between the MIN and MAX marks. Open the cap only when the engine is cold.
- Close the cap, start the engine and watch the gauge.
- Coolant does not get used up. If the level drops again there is a leak, so see a mechanic.
? Is there a puddle under the engine, or a wet or split hose?
> Coolant leak | 3 | 60 | Torch | Hose, clamp, radiator or water pump
! Do not drive while it is overheating. It can destroy the engine.
- Take a photo of the wet area to show the mechanic.
- Have the car towed if the coolant keeps falling.
- Ask for a pressure test. It shows exactly where the leak is.
? Does it only overheat in slow traffic, and the radiator fan never runs?
> Radiator fan not working | 3 | 60 | Owner's manual | Fan fuse, relay or fan motor
! The fan can start by itself, even with the engine off. Keep your hands out.
- With the engine off and cold, check the fan fuse listed in your manual.
~ fuse | Look through the fuse's window. A gap in the metal strip means it has blown.
- Until it is repaired avoid slow traffic. If the needle climbs, stop.
- Ask the mechanic to test the fan relay, motor and temperature sensor.

@problem car_brake | Brakes squeal, grind or feel soft | brake pads noise stopping pedal
!! Brakes keep you alive. If the pedal sinks to the floor or the brake warning light stays on, do not drive. Have the car towed.
? Does the pedal feel soft or spongy, or sink slowly?
> Soft brake pedal | 3 | 90 | None | Brake fluid, hose or cylinder
! Do not drive this car until it is repaired.
- Look at the brake fluid tank. If it is below MIN there may be a leak.
~ brakefluid | Look at the level through the side of the tank. Keep the cap closed.
- Look for wet patches inside each wheel.
- Call a tow or a mobile mechanic, and tell them what you found.
? Do you hear metal grinding when you brake?
> Worn-out brake pads | 3 | 90 | None | Brake pads, maybe discs
! Grinding means the pad is gone and metal is rubbing metal. Stopping takes longer.
- Drive only to the nearest garage, slowly, or have it towed.
- Ask for pads on both wheels of the same axle.
- Ask to see the old pads and the disc thickness.
? Is it only a light squeal, mostly on cold or wet mornings?
> Check for surface rust and pad wear | 1 | 15 | Torch | Brake pads if thin
- Surface rust after rain is normal. It should go after a few stops.
- Look through the wheel at the pad. If there is less than 3 mm of pad material, plan a replacement now.
~ pads | The pad presses on the disc. Less than 3 mm of pad means it is time for new ones.
- If the squeal stays all day, have the pads inspected this week.

@problem car_tyre | Flat or losing air | tyre tire puncture wheel spare
!! Move well off the road onto flat, firm ground. Turn on the hazard lights. If you cannot get clear of traffic, stay away from the car and call for help.
? Is the tyre flat right now, and do you have a spare?
> Fit the spare wheel | 2 | 30 | Jack, wheel spanner, spare wheel, owner's manual | Spare wheel
! Never put any part of your body under a car held only by a jack.
- Put on the handbrake, choose first gear or Park, and block the opposite wheel with a stone or wood.
- Loosen each wheel nut half a turn while the wheel is still on the ground.
~ loosen | Turn each nut anticlockwise, half a turn only, before you lift the car.
- Place the jack at the point shown in your manual. Lift until the tyre just clears the ground.
~ jack | Lift slowly until the tyre is just off the ground.
- Remove the nuts and swap the wheel. Tighten the nuts by hand in a star pattern.
- Lower the car, then tighten the nuts firmly in a star pattern.
~ star | Tighten the nuts across from each other, in this order.
- Small "space-saver" spares have a speed limit printed on them. Repair the main tyre soon.
- Check the nuts again after about 50 km.
? Does it lose air slowly, over days?
> Find a slow leak | 1 | 15 | Pressure gauge, soapy water | Valve or puncture repair
- Pump the tyre to the pressure on the sticker inside the driver's door.
~ gauge | Press the gauge straight onto the valve and read the number.
- Brush soapy water over the tread, the valve and the rim edge. Bubbles show the leak.
~ bubbles | Growing bubbles show where the air escapes.
- If there is a nail, leave it in and drive slowly to a tyre shop.
- A hole in the middle of the tread can usually be repaired. A hole in the side wall cannot.
? Is there a bulge, a deep cut or cords showing?
> Replace the tyre | 3 | 45 | None | New tyre
! A bulging tyre can burst without warning. Do not drive on it.
- Fit the spare or have the car towed.
- Buy the same size as printed on the side, for example 195/65 R15.
~ tyresize | How to read the size on the side of the tyre.
- Ask for wheel balancing after fitting.

@item bike | Motorbike | 12
@care 1 | Clean and oil the chain, check its slack
@care 1 | Check tyre pressure and lights
@care 4 | Change engine oil
@care 12 | Check spark plug, brake pads and air filter

@problem bike_start | Will not start | kick self engine spark plug choke motorcycle scooter
!! Work outdoors or with doors open. Exhaust gas can kill in a closed room.
? Is the red kill switch off, the fuel tap closed or the tank nearly empty?
> Check the simple things | 1 | 5 | None | Fuel
- Set the kill switch to RUN.
~ killswitch | Kill switch on RUN, fuel tap on ON (or RES if the tank is low).
- Turn the fuel tap to ON or RES. Shake the bike gently and listen for fuel.
- Pull in the clutch, choose neutral and fold up the side stand. Many bikes will not start otherwise.
- On a cold morning use the choke, if your bike has one.
? Does the self-start only click, or are the lights weak?
> Weak battery | 2 | 30 | Screwdriver, battery charger for motorcycles | Battery
! Remove the black (−) cable first. Keep sparks away from the battery.
- If your bike has a kick-start, use it for now.
- Check that both battery screws are tight and clean.
~ terminals | Black (−) comes off first and goes back on last.
- Charge the battery with a motorcycle charger, not a car fast charger.
- If it goes flat again in a few days, replace it with the same type and size.
? Does it turn over well but not fire, or is the spark plug black or wet?
> Clean or change the spark plug | 2 | 25 | Spark plug spanner, wire brush, rag | Spark plug with the same code
! Let the engine go completely cold first.
- Pull off the plug cap and clean around the plug so dirt cannot fall in.
- Unscrew the plug. Light brown is healthy. Black, wet or worn means clean or replace.
~ plug | Compare the tip of your plug with these two.
- Brush it clean and dry it. A new plug costs little and is the better choice.
- Screw it in by hand first, so the thread does not get damaged. Then tighten gently.
- Push the cap on until it clicks, and start the bike.

@problem bike_chain | Chain is loose, noisy or slipping | sprocket slack jerk
!! Engine off and key out. A turning chain can take off a finger.
? Does the chain look dry, rusty or dirty?
> Clean and oil the chain | 1 | 20 | Old brush, kerosene or chain cleaner, rag | Chain oil
! Turn the wheel by hand only. Never clean a chain with the engine running.
- Put the bike on its centre stand, in neutral.
- Brush cleaner onto the chain and wipe it dry.
- Drip chain oil on the inside of the chain while turning the wheel by hand.
~ chainoil | Oil the inner side of the chain, where it touches the sprockets.
- Wait 10 minutes and wipe off the extra. Keep oil off the tyre and brake.
? Can you move the middle of the chain up and down more than your manual allows (often about 25 to 35 mm)?
> Tighten the chain | 2 | 30 | Two spanners, ruler | None
! A chain that is too tight can break. Leave the slack your manual asks for.
- Loosen the rear axle nut a little.
- Turn the adjusters on both sides by the same amount. Use the marks to keep the wheel straight.
~ marks | Both adjusters should point to the same mark.
- Measure the slack at the tightest place in the chain.
~ slack | Push the chain up and down in the middle of the lower run, and measure the total movement.
- Tighten the axle nut firmly and fit its pin again if it has one.
- Spin the wheel and test the rear brake before you ride.
? Are the sprocket teeth hooked or sharp, or does the chain still slip after tightening?
> Replace chain and sprockets | 3 | 60 | None | Chain and sprocket set
- Replace the chain and both sprockets together. A new chain on old teeth wears out fast.
- Take your bike model and year to the shop so the size is right.
- Ride gently until it is done.

@problem bike_brake | Brakes are weak | stopping lever disc drum pads
!! Do not ride in traffic with weak brakes.
? Is it a drum brake with a cable, and does the lever or pedal move too far?
> Adjust the brake | 2 | 15 | Spanner or hand nut | Brake shoes if worn
- Find the adjusting nut at the end of the cable or rod.
- Turn it in a little. Aim for about 20 mm of free movement.
~ drum | Turn the nut in until the lever moves about 20 mm before the brake starts to grip.
- Spin the wheel. It must turn freely when the brake is released.
- Look at the wear arrow on the drum. If it is past the mark, replace the shoes.
- Test at walking speed first.
? Is it a disc brake, and are the pads thinner than 2 mm or squealing?
> Replace disc pads | 3 | 45 | None | Brake pads for your model
! Keep oil and fingers off the disc and pads.
- Ask the mechanic to check the disc thickness too.
- For the first 100 km brake gently so new pads settle in.
? Does a disc brake lever feel soft, or is the fluid low?
> Brake fluid problem | 3 | 45 | None | Brake fluid, seals or hose
! Do not ride. Brakes can fail completely.
- Look for wet marks on the hose and at the wheel.
- The system must be repaired and bled by a mechanic.

@problem bike_mileage | Uses too much fuel or smokes | mileage petrol smoke average economy
? Are the tyres soft or does the brake rub when you push the bike?
> Make it roll freely | 1 | 15 | Pump, pressure gauge | None
- Pump the tyres to the pressure in the manual or on the sticker.
~ gauge | Press the gauge straight onto the valve and read the number.
- Lift each wheel and spin it. If it stops quickly, the brake is rubbing, so loosen the adjuster slightly.
- Oil the chain.
~ chainoil | Oil the inner side of the chain while you turn the wheel by hand.
? Is the air filter grey, oily or blocked?
> Clean or change the air filter | 2 | 20 | Screwdriver | Air filter
- Open the filter box and lift the filter out.
- Foam: wash in soapy water, dry fully and oil lightly. Paper: tap out the dust, or replace it.
~ airfilter | The two common kinds of air filter.
- Wipe the box clean and close it so no dust can get past.
? Is the smoke blue, or do you add oil between services?
> Engine is burning oil | 3 | 240 | None | Piston rings or valve seals
! Riding with too little oil can seize the engine and lock the wheel.
- Check the oil level today and fill to the mark.
- Ask for a compression test before you agree to open the engine.
- Use "Repair or replace" in this app before you pay for an engine rebuild.

@item cycle | Bicycle | 10
@care 1 | Pump tyres and oil the chain
@care 3 | Check brake pads, cables and bolts
@care 12 | Full service: bearings, gears and wheels

@problem cycle_flat | Flat tyre | puncture tube air wheel
? Is the tyre soft, but stays hard for days after pumping?
> Pump it and check the valve | 1 | 5 | Pump | Valve cap or core
- Pump to the pressure printed on the side of the tyre.
- Put a drop of water on the valve. If it bubbles, tighten the small valve core or change the tube.
~ valve | Small bubbles mean air is escaping through the valve.
? Does it go flat again within minutes or hours?
> Repair the puncture | 1 | 30 | Tyre levers, pump, bowl of water | Patch kit or new tube
- Take the wheel off. Let out all the air.
- Use two levers to lift one side of the tyre off the rim, then pull out the tube.
~ levers | Hook one lever under the tyre edge and clip it to a spoke. Use the second lever a hand's width along.
- Pump the tube a little and hold it in water. Bubbles show the hole. Mark it and dry it.
~ bowl | Pass the tube slowly through the water. A stream of bubbles marks the hole.
- Sand the spot, add glue, wait until it feels dry, then press the patch on hard.
- Feel carefully inside the tyre for the thorn or glass and remove it. If you skip this it will puncture again.
- Put the tube and tyre back by hand. Pump, and check the tyre sits evenly all round.
? Is the tyre cracked, worn smooth or showing threads?
> Replace the tyre | 1 | 30 | Tyre levers, pump | Tyre of the same size
- Read the size on the side, for example 26 x 1.95, and buy the same.
- Fit a new tube at the same time if the old one has many patches.
- Follow the arrow on the side for the rolling direction.
~ direction | The arrow on the tyre wall shows which way it should roll.

@problem cycle_brake | Brakes do not stop well | pads cable rim disc lever
!! Do not ride on roads until both brakes work.
? Does the lever touch the handlebar when you squeeze?
> Tighten the brake cable | 1 | 15 | Allen key or 10 mm spanner | Cable if frayed
- Turn the small barrel at the lever outward a few turns. Often this is enough.
~ barrel | The barrel adjuster is where the cable enters the brake lever.
- If not, turn the barrel back in and loosen the cable bolt at the brake.
- Pull the cable tight, then tighten the bolt.
- Squeeze hard ten times and check that nothing slips.
? Are the pads worn down to the lines, or hard and shiny?
> Change the brake pads | 1 | 20 | Allen key | Pads of the same type
- Photograph the old pad so you can copy its position.
- Fit the new pad so it touches only the metal rim, never the tyre.
~ padline | The pad presses on the rim only, never on the tyre.
- Make both pads sit the same distance from the rim.
- Test at walking speed.
? Is the rim or disc oily or dirty?
> Clean the braking surface | 1 | 15 | Clean cloth, rubbing alcohol | New pads if they are soaked in oil
- Wipe the rim or disc with alcohol on a clean cloth.
- Sand rim pads lightly to take off the shine.
- Disc pads soaked in oil cannot be cleaned. Replace them.

@problem cycle_chain | Chain falls off or gears slip | gear shifting derailleur
? Is the chain dry, rusty or full of black dirt?
> Clean and oil the chain | 1 | 20 | Brush, rag, dish soap | Bicycle chain oil
- Turn the pedals backwards while brushing with soapy water. Rinse and dry.
- Put one drop of oil on each link, turn the pedals, then wipe off the extra.
~ chainoil | Oil the inner side of the chain while you turn the pedals backwards.
? Does it miss gears or click, with a clean chain?
> Adjust the gear cable | 1 | 15 | None | Cable if rusty
- Shift to the smallest rear gear.
- Click the shifter once. If the chain is slow to climb, turn the barrel adjuster outward half a turn.
~ gears | The barrel adjuster on the rear gear changer. Half a turn at a time.
- If it jumps too far, turn the barrel inward half a turn.
- Repeat until each click moves exactly one gear.
? Does it still slip under hard pedalling?
> Worn chain or cogs | 2 | 45 | Chain tool, ruler | Chain, maybe rear cogs
- Measure 12 links. New is 12 inches (30.5 cm). If it is more than 12⅛ inches, replace the chain.
~ chainwear | Put the ruler's 0 on a pin and look where the pin at 12 inches sits.
- Count the gears on the back and buy a chain for that number.
- If a new chain slips, the rear cogs are worn too.

@problem cycle_wobble | Wheel wobbles or something is loose | spoke bent rim handlebar
? Does the wheel move side to side when you push it by hand?
> Tighten the wheel | 1 | 10 | 15 mm spanner or quick-release lever | None
- Make sure the wheel sits fully in the frame.
- Tighten both nuts, or close the quick-release lever firmly so it leaves a mark on your palm.
~ qr | A closed quick-release lever lies along the frame and needs a firm push to close.
- If it still moves, the bearing needs a bicycle shop.
? Are any spokes loose or broken?
> Spoke repair | 3 | 45 | Spoke key | Spoke
- Squeeze pairs of spokes. Mark any that are loose.
~ spokes | Squeeze two crossing spokes at a time. Mark any that feel loose with tape.
- A shop can straighten ("true") a wheel quickly and cheaply.
- Do not ride far with a broken spoke. Others will follow.
? Do the handlebars turn or rattle on their own?
> Tighten the handlebars | 1 | 10 | Allen keys | None
! Loose handlebars can throw you off. Check them before every ride until you are sure.
- Stand in front and hold the wheel between your knees. Line up the handlebars.
- Tighten the stem bolts a little at a time, left and right in turn.
~ stem | Line the bars up square with the wheel, then tighten the bolts a little at a time.
- Hold the front brake and rock the bicycle. A knock means the headset needs adjusting by a shop.

@item phone | Mobile phone | 5
@care 1 | Back up photos and contacts
@care 3 | Clean the charging port and speaker
@care 12 | Check battery health

@problem phone_charge | Will not charge | charger cable port battery charging usb
!! If the phone is swollen, very hot or smells sweet, stop. Do not charge it or press on it. Keep it away from things that burn and take it to a repair shop.
? Does it charge with a different cable and charger?
> Replace the cable or charger | 1 | 5 | None | Good-quality cable or charger
- Test the old cable and the old plug separately to find the bad one.
~ cable | Change one part at a time. The test that fails points to the bad part.
- Buy a certified charger. Very cheap ones can overheat.
? Is there fluff in the port, or does the plug feel loose?
> Clean the charging port | 1 | 10 | Wooden toothpick, torch | None
! Switch the phone off first. Never use metal or water in the port.
- Shine a light into the port.
- Gently lift the fluff out with a dry wooden toothpick. Do not scrape the gold contacts.
~ port | Fluff packs into the bottom of the port. Lift it out; keep away from the contacts.
- Plug in. The cable should click and sit flush.
? Did the phone get wet, or does it show a moisture warning?
> Dry the phone | 1 | 300 | Soft cloth | None
! Do not charge a wet phone. It can short-circuit. Do not use a hair dryer or rice.
- Unplug it and switch it off. Wipe it dry and take out the SIM tray.
- Stand it with the port facing down in moving air, such as a fan, for several hours.
~ dry | Port facing down, in moving air from a fan.
- Try wireless charging if your phone has it. If it fell in sea water, take it to a shop soon.

@problem phone_battery | Battery drains fast | power heat overheating swollen
!! A swollen battery can catch fire. If the back is lifting or the screen is bulging, stop using the phone and take it to a shop.
? Does one app use most of the battery in Settings > Battery?
> Stop the hungry app | 1 | 10 | None | None
- Open Settings > Battery and look at usage by app.
- Update the app. If that does not help, restrict it in the background or uninstall it.
- Turn the screen brightness down and shorten the screen timeout.
- Restart the phone.
? Is the phone 2 to 3 years old or more, or does it shut down at 20 to 30%?
> Replace the battery | 3 | 60 | None | Original or certified battery
! Do not open a glued phone without training. A pierced battery burns.
- Check battery health in Settings if your phone shows it. Below 80% means worn.
- Compare the maker's service centre price with a local shop.
- Back up the phone before you hand it over.
? Did it start after a system update?
> Settle or reset the software | 1 | 30 | None | None
- Give it two days. Phones work in the background after an update.
- Update all apps.
- If it is still bad, back up everything and do a factory reset. A reset deletes all data on the phone.

@problem phone_screen | Screen is cracked or not responding | display touch broken glass black lcd
? Is the glass cracked, but touch and picture still work?
> Make it safe and decide | 1 | 10 | Clear tape or screen protector | Screen unit
! Cracked glass can cut your finger or ear.
- Put clear tape or a screen protector over the crack now.
~ tape | Clear tape holds the glass together and protects your fingers.
- Back up your data today, because the touch may stop working.
- Get two prices for a new screen, then use "Repair or replace" in this app.
? Is the picture fine but touch is not working properly?
> Fix the touch | 1 | 15 | Soft cloth | None
- Take off the case and screen protector. Clean and dry the screen.
- Force restart. On most phones hold Power and Volume Down for 10 to 20 seconds.
~ restart | Hold both buttons together until the phone restarts. Button places differ by model.
- Unplug the charger. A bad charger can confuse the touch.
- If only one area is dead, the screen must be replaced.
? Is the screen black but the phone still rings or vibrates?
> Black screen | 3 | 60 | None | Screen unit or cable
- Force restart first: hold Power and Volume Down for 10 to 20 seconds.
~ restart | Hold both buttons together until the phone restarts. Button places differ by model.
- Charge for 30 minutes and try again.
- If it still rings but stays black, the screen or its cable has failed. Ask the shop to save your data.

@problem phone_sound | No sound or people cannot hear me | speaker microphone mic volume call
? Does sound work with earphones or Bluetooth, or was one still connected?
> Check the sound settings | 1 | 5 | None | None
- Turn Bluetooth off and on. The sound may be going to another device.
- Press volume up during a call. Switch off silent and Do Not Disturb.
- Restart the phone.
? Is the speaker or microphone hole dirty?
> Clean the speaker and microphone | 1 | 10 | Soft dry toothbrush | None
! Do not push pins into the holes. You can break the microphone.
- Take off the case. Some cases cover the microphone.
- Brush gently across the holes with a dry, soft brush.
~ speaker | Sweep across the holes, never push into them.
- Record a voice note and play it back to test both.
? Does the voice recorder work, but not one app?
> Allow the microphone | 1 | 5 | None | None
- Open Settings > Apps, choose the app, then Permissions, and allow the microphone.
- Update the app.
- If every app fails even after a restart, the part needs a repair shop.

@item laptop | Laptop | 6
@care 1 | Back up your files
@care 6 | Blow dust out of the vents
@care 12 | Check battery health and free disk space

@problem lap_on | Will not turn on | power dead black screen charger boot
!! If the battery is swollen (the touchpad or case is lifting), unplug the laptop and do not use it. Take it to a shop.
? Is there no charging light at all?
> Test the charger | 1 | 15 | Another socket, matching charger | Charger with the same voltage and plug
! Use a charger with the same voltage and equal or higher amps. The wrong one can kill the laptop.
- Try another wall socket.
- Push both ends of the charger cable in firmly. Look for cuts or burns.
~ charger | Check both plugs and the whole cable for cuts, kinks or burn marks.
- Test with a friend's matching charger.
- If the plug wobbles in the laptop, the power socket needs repair.
? Are there lights or fan noise, but a black screen?
> Wake the screen | 1 | 15 | External monitor or TV if you have one | Memory or screen cable
- Turn the brightness up.
- Hold the power button for 15 seconds, wait, then start it again.
- Connect a TV or monitor. If that shows a picture, the laptop screen or its cable is faulty.
~ monitor | If the TV shows a picture, the laptop itself is working.
- Beeps are a code. Count them and search for your model's beep codes.
? Is it totally dead, even with a good charger?
> Drain the leftover power | 1 | 10 | None | Battery or motherboard
- Unplug the charger. Take the battery out if it clips out from the outside.
- Hold the power button for 30 seconds.
~ powerhold | Charger out, then hold the power button for a full 30 seconds.
- Connect only the charger and try again.
- If it starts without the battery, the battery is bad. If not, the motherboard needs a technician.

@problem lap_slow | Very slow | hang freeze lag speed storage
? Is the disk almost full (less than 10% free)?
> Free some space | 1 | 30 | None | None
- Empty the recycle bin and delete old downloads.
- On Windows run Settings > System > Storage. On a Mac open Storage settings.
- Uninstall programs you do not use.
? Do many programs open when it starts?
> Cut the startup programs | 1 | 15 | None | None
- On Windows press Ctrl+Shift+Esc, open Startup, and disable what you do not need.
- Run a full virus scan with the built-in security app.
- Restart, and install the waiting updates.
? Does it have an old spinning hard disk, or 4 GB of memory or less?
> Upgrade to an SSD or more memory | 2 | 90 | Small screwdriver, backup drive | SSD, RAM
! Switch off, unplug and touch bare metal before you open it. Back up first.
- Look up your exact model to see which SSD and memory fit. Some laptops are soldered and cannot be upgraded.
- An SSD makes the biggest difference on an old laptop.
- Copy the old disk to the SSD, then swap them. A shop can do this in an hour or two.

@problem lap_hot | Overheats or the fan is loud | heat fan dust shutdown temperature
? Do you use it on a bed, sofa or your lap?
> Give it air | 1 | 2 | Hard flat surface | Cooling stand, if you like
- Move it to a hard, flat surface. Soft cloth blocks the vents.
- Lift the back edge by 2 to 3 cm.
~ raise | A book or stand under the back edge lets air flow under it.
? Can you see dust in the vents?
> Blow out the dust | 1 | 15 | Compressed air can | None
! Switch off and unplug first. Hold the can upright.
- Use short bursts into the vents.
~ vents | Short bursts into the vents, can upright, laptop off and unplugged.
- Hold the fan still with a toothpick, if you can reach it, so it does not spin too fast.
- Keep going until no more dust comes out.
? Is it clean, but still hot and shutting down?
> Renew the thermal paste or fan | 3 | 90 | None | Thermal paste, fan
- Ask the shop to clean inside, replace the thermal paste and test the fan.
- This is normal service after 3 to 4 years, and usually not expensive.

@problem lap_keys | Keyboard or touchpad not working | keys spill water liquid typing
? Did you just spill something on it?
> Spill first aid | 2 | 1440 | Towel | Keyboard, if damaged
! Unplug the charger right away, with dry hands. Do not switch it on to see if it works.
- Hold the power button until it is off.
- Unplug everything. Remove the battery if it clips out.
- Turn it upside down like a tent on a towel for at least 24 hours.
~ tent | Keys face down so the liquid runs out, not deeper in.
- Sweet or salty drinks corrode. Have a shop clean it, even if it starts.
? Do only a few keys fail or stick?
> Clean the keys | 1 | 15 | Compressed air, cotton bud, rubbing alcohol | Keycap or keyboard
- Switch off. Tilt the laptop and blow air under the keys.
- Clean around the key with a cotton bud that is slightly damp with alcohol.
~ keys | Run the damp bud around the edge of the key.
- Let it dry for 10 minutes.
? Does nothing respond, but a USB keyboard or mouse works?
> Reset the keyboard and touchpad | 1 | 15 | USB keyboard or mouse | Keyboard
- Look for a touchpad lock, often an Fn key with a touchpad picture.
~ fnkey | Hold Fn and press the key with the touchpad picture.
- On Windows open Device Manager, uninstall the keyboard or touchpad, and restart.
- If it also fails in the startup menu (BIOS), the part must be replaced.

@item tv | TV | 8
@care 3 | Dust the vents with the TV unplugged
@care 6 | Install software updates

@problem tv_on | Will not turn on | power dead standby light red
!! Never open a TV. Parts inside hold a dangerous charge even when it is unplugged.
? Is the small standby light off?
> Check the power | 1 | 10 | A lamp to test the socket | Power cable
- Plug a lamp into the same socket to check that it has power.
~ lamp | A lamp is an easy way to test a socket.
- Push the power cable firmly into the back of the TV. Skip any extension lead.
- Check for a main switch on the TV itself.
? Is the standby light on, but the remote does nothing?
> Test the remote | 1 | 5 | Phone camera | Batteries or remote
- Press the power button on the TV itself. If that works, the remote is the problem.
- Change both batteries.
- Point the remote at your phone's front camera and press a button. A flashing light means an infrared remote is working.
~ remote | Your eyes cannot see the remote's light, but the phone camera can.
? Does the light blink, or does the TV click and go off again?
> Power reset | 1 | 10 | None | Power board
- Unplug the TV and wait 5 minutes. Hold its power button for 20 seconds.
~ powerreset | Unplug and wait, then hold the TV's own power button to drain leftover power.
- Plug it straight into the wall and try again.
- If it still blinks, count the blinks and tell the technician. It is usually the power board.

@problem tv_picture | No picture, lines or dark screen | display black lines backlight panel
!! Never open a TV. Parts inside hold a dangerous charge even when it is unplugged.
? Is there no picture from one device only?
> Check cable and input | 1 | 10 | Another HDMI cable | HDMI cable
- Press Source or Input and choose the right one.
- Unplug and reconnect the HDMI cable at both ends.
~ hdmi | Note the number of the port you use and choose the same one with Source or Input.
- Try another HDMI port, then another cable.
? Can you hear sound, and see a faint picture with a torch held to the screen?
> Backlight has failed | 3 | 120 | Torch | LED strips or power board
- Switch off power saving and reset the picture settings first.
- If you still only see a faint picture with the torch, the backlight needs a technician.
- It can usually be repaired for much less than a new TV. Ask for a price first.
? Are there cracks, or lines that stay on every input and in the menu?
> Panel damage | 3 | 120 | None | Screen panel
- Open the TV menu. If the lines go over the menu too, the fault is inside the TV.
- A new panel often costs nearly as much as a new TV.
- Use "Repair or replace" in this app before you pay.

@problem tv_sound | No sound or bad sound | audio speaker mute volume
? Is it muted, or is a soundbar or headphone connected?
> Reset the sound output | 1 | 5 | None | None
- Press Mute once and turn the volume up.
- In Settings > Sound choose "TV speaker".
- Turn off Bluetooth audio and unplug headphones.
? Is it only one channel, app or device?
> Fix that source | 1 | 10 | None | HDMI cable
- Try another channel or app. If that has sound, the TV is fine.
- Set the sound format to PCM or Stereo in the TV or the box.
- Restart the box and change the HDMI cable.
? Is there no sound from anything?
> Reset the TV | 1 | 20 | Wi-Fi password | Speaker or main board
- Unplug for 5 minutes and try again.
~ powerreset | Unplug and wait, then hold the TV's own power button to drain leftover power.
- Install the TV's software update.
- As a last try, use factory reset. You will need to sign in to your apps again.
- Still silent? A soundbar may cost less than a repair.

@problem tv_wifi | Smart TV will not connect | internet wifi network streaming app
? Do other devices also have no internet?
> Restart the router | 1 | 10 | None | None
- Unplug the router for 30 seconds, then plug it in and wait 3 minutes.
~ router | Pull the power plug, wait 30 seconds, and give it 3 minutes to start.
- If your phone has no Wi-Fi internet either, call your internet company.
? Is the Wi-Fi signal on the TV weak?
> Improve the signal | 1 | 15 | Network cable if possible | Cable or Wi-Fi extender
- Move the router closer, or higher up and out of cupboards.
~ routerplace | Walls, cupboards and metal block Wi-Fi. High and open works best.
- Choose the 2.4 GHz network. It reaches further than 5 GHz.
- A network cable is the most reliable fix.
? Is the signal good, but apps fail?
> Refresh the TV | 1 | 20 | Wi-Fi password | Streaming stick for old TVs
- Forget the network in the TV and connect again.
- Check that date and time are right. Wrong time blocks streaming apps.
- Update the TV and the app.
- Old TVs lose support. A streaming stick makes them smart again for little money.

@item ac | Air conditioner | 12
@care 1 | Wash the indoor filter in the cooling season
@care 12 | Full service before summer
@care 6 | Clear leaves and dust around the outdoor unit

@problem ac_cool | Runs but does not cool | cooling gas refrigerant warm air
!! Switch off at the main breaker before you touch any part. Never open the outdoor unit: it holds a dangerous charge.
? Is the filter grey with dust?
> Wash the filter | 1 | 30 | Soft brush, water | Filter if torn
! Switch the AC off at the breaker first. Use a steady ladder.
- Open the front cover and slide the filters out.
~ acfilter | Lift the front cover until it stays up, then slide each filter down and out.
- Wash with lukewarm water and let them dry fully in the shade.
- Put them back, close the cover and test for 15 minutes.
? Is the remote on Fan or Dry, or set above room temperature?
> Correct the settings | 1 | 2 | None | Remote batteries
- Choose Cool (snowflake) and set 24 °C (75 °F). Set the fan to high.
~ acremote | The remote screen should show Cool, 24 °C and a high fan.
- Close doors, windows and curtains. Wait 20 minutes.
? Is the outdoor unit silent, blocked by dirt, or is there ice on the pipes?
> Outdoor unit, gas or ice problem | 3 | 90 | None | Capacitor, fan motor or leak repair
! Refrigerant gas can freeze skin and is under pressure. In many countries only a licensed technician may handle it.
- If there is ice, switch Cool off and run only the fan for 2 hours to melt it.
- With the power off, clear leaves and boxes around the outdoor unit.
- Call a technician. AC gas is not used up, so if it is low, ask them to find and repair the leak before refilling.

@problem ac_water | Water drips indoors | leak drain pipe dripping
!! Switch the AC off at the breaker. Keep water away from sockets.
? Is the filter dirty or is there ice on the indoor coil?
> Clean the filter and melt the ice | 1 | 150 | Towel, bucket | None
- Leave the AC off for 2 hours so the ice melts. Put a bucket under it.
- Wash and dry the filter.
~ acfilter | Lift the front cover until it stays up, then slide each filter down and out.
- Start again. If ice comes back, the gas may be low, so call a technician.
? Is no water coming out of the drain pipe outside?
> Clear the drain pipe | 2 | 30 | Wet-and-dry vacuum, cloth | None
! Breaker off. Use a steady ladder.
- Find the drain pipe outside.
- Hold a wet-and-dry vacuum tightly on the end with a cloth, and run it for 2 minutes.
~ drainvac | Wrap a cloth around the pipe end so the vacuum seals well.
- Check that the pipe has no loops and always runs downhill.
- Switch on and look for a steady drip outside.
? Is it a new installation, or does the indoor unit hang crooked?
> Level the unit | 3 | 60 | None | Bracket or drain tray
- Hold a level, or a phone level app, against the unit.
- It must be level or lean slightly to the drain side.
- Ask the installer to correct it. New work should be under warranty.

@problem ac_on | Will not turn on | power breaker remote trip
!! If the breaker trips again after one reset, leave it off and call an electrician.
? Is the breaker off, or has it tripped?
> Reset the breaker once | 1 | 5 | Torch | None
! Dry hands only. If you smell burning, do not reset it.
- Switch the AC off with the remote.
- Turn the breaker fully off, then on, one time only.
~ breaker | Push the switch all the way down, then all the way up. Do it once only.
- Wait 5 minutes and start the AC.
? Does it start with the button on the indoor unit?
> Fix the remote | 1 | 5 | None | Batteries or remote
- Change the batteries and check for a locked symbol on the remote.
- Stand closer and point it at the unit.
- The emergency button is usually under the front cover. Use it until you get a new remote.
~ acbutton | Lift the front cover. The small button starts the AC without the remote.
? Is there power, but the light blinks or nothing happens?
> Read the error code | 3 | 60 | Phone camera | Circuit board or sensor
- Switch the breaker off for 10 minutes, then on.
- Write down the code on the display or film the blinking light.
- Give the code and the model number to the technician, so they can bring the right part.

@problem ac_smell | Bad smell or noise | odor odour rattling burning noise
!! A burning smell is urgent. Switch the AC off at the breaker now and call an electrician.
? Does it smell damp or like old socks?
> Clean out the mould | 1 | 45 | Soft brush, AC coil cleaner spray | None
! Breaker off before spraying. Open the windows.
- Wash and dry the filters.
- Spray coil cleaner on the fins and wait as long as the can says.
~ fins | Spray evenly over the metal fins behind the filters.
- Run the fan only for 30 minutes to dry the inside.
- Use fan-only for 10 minutes at the end of each day to stop it coming back.
? Does it rattle or buzz?
> Find the loose part | 1 | 20 | Screwdriver | Rubber pads
! Breaker off first.
- Press gently on the covers. Tighten loose cover screws.
- Check that filters and the front cover are clicked in.
- With the power off, look for leaves or stones around the outdoor unit and its feet.
? Is there grinding or screeching?
> Worn motor or bearing | 3 | 90 | None | Fan motor or bearing
- Stop using it. It can damage the compressor, which is the costliest part.
- Record the sound on your phone for the technician.

@item clock | Clock and watch | 15
@care 12 | Change the battery before it leaks
@care 6 | Dust the clock and check the time

@problem clock_stop | Stopped | battery dead hands watch
? Is the battery old, or are its contacts white or green?
> New battery and clean contacts | 1 | 10 | Cotton bud, vinegar, dry cloth | Battery of the same size
! Keep button batteries away from children. If one is swallowed, go to hospital at once.
- Take the battery out. Note which way + points.
~ battery | The flat end of the battery goes against the spring.
- Clean any crust with a cotton bud that is slightly damp with vinegar. Dry it well.
- Fit a fresh alkaline battery.
- Set the time with the wheel on the back.
? Do the hands touch each other or the glass?
> Free the hands | 1 | 10 | None | None
- Take off the front glass, if it opens.
- Bend the hands very gently so the hour, minute and second hands do not touch.
~ hands | Seen from the side, each hand needs a small gap from the next one and from the glass.
- Turn the minute hand once around the full dial. Nothing should catch.
? Is it a quartz wall clock that still does not tick with a new battery?
> Replace the clock movement | 2 | 30 | Pliers or small spanner | Quartz movement with the same shaft length
- Pull the hands straight off. Undo the nut in the middle of the dial.
- Lift the old movement out from the back.
- Measure the shaft length and buy a matching movement. They are cheap.
~ movement | The parts in order. Measure the shaft from the front of the movement box.
- Fit it and tighten the nut gently. Push on the hands, all pointing to 12.
- Set the time and hang it up.

@problem clock_time | Runs fast or slow | late early pendulum accuracy
? Is it a battery clock that is losing time?
> Change the battery | 1 | 5 | None | Alkaline battery
- A weak battery makes a clock run slow before it stops.
- Use a normal alkaline battery. Rechargeable ones have a lower voltage.
~ battery | The flat end of the battery goes against the spring.
- Set the time and check again after a week.
? Does it have a pendulum?
> Adjust the pendulum | 1 | 10 | None | None
- Make sure the clock hangs straight, so the tick and tock are even.
- Find the nut under the pendulum weight.
- Running fast? Lower the weight. Running slow? Raise it.
~ pendulum | Turn the nut under the weight. Up makes it faster, down makes it slower.
- Make one turn, wait 24 hours, then check. Repeat.
? Is it a wind-up or automatic watch that is many minutes wrong each day?
> Service the watch | 3 | 60 | None | Service or cleaning
- Keep it away from speakers, magnets and laptops. Magnetism makes a watch run fast.
- Ask a watchmaker to check it for magnetism first. That takes a minute and is cheap.
- Mechanical watches usually need a service about every 5 years.

@problem clock_noise | Too loud or buzzing | ticking noise alarm
? Is the ticking too loud for a bedroom?
> Make it quiet | 1 | 20 | Pliers | Silent "sweep" movement
- Put felt pads between the clock and the wall.
- Swap the movement for a silent "sweep" type with the same shaft length.
~ movement | Buy a silent movement with the same shaft length.
? Does a plug-in clock buzz or smell hot?
> Stop using it | 3 | 30 | None | Motor or new clock
! Unplug it now. Do not open a mains-powered clock.
- Old mains motors can overheat.
- If it is valuable, take it to a clock repairer. Otherwise replace it.
? Does the alarm or chime sound at the wrong time?
> Set the chime | 1 | 15 | None | None
- Look for a Silent, Chime or Night switch on the side or back.
- Move the minute hand forward slowly and let each chime finish. Never turn it backward on an old chiming clock.
~ forward | Turn the minute hand forward only, and stop at each hour to let the chime finish.
- If it still counts wrong, a clock repairer can reset it.

@problem clock_glass | Broken glass or fogged watch | water crystal strap scratch
? Is there fog or water inside a watch?
> Dry the watch quickly | 3 | 60 | Soft cloth | New seal
! Do not press the buttons or wind it. That pushes water deeper.
- Wipe it dry and keep it somewhere warm, not hot.
- Take it to a watchmaker within a day or two, before rust starts.
- Ask for a new rubber seal and a water test.
? Is the glass cracked?
> Replace the glass | 3 | 30 | Tape | Glass or crystal
- Put clear tape over the crack to hold the pieces.
- Stop wearing the watch, because small pieces can jam the hands.
- For a wall clock, measure the diameter and have a glass shop cut a new piece.
? Is the strap or pin broken?
> Change the strap | 1 | 10 | Thin screwdriver or spring-bar tool | Strap, spring bars
- Measure the space between the lugs in millimetres.
~ lugwidth | Measure inside, between the two lugs. That is the strap width.
- Push the spring bar inward and slide the strap out. Work over a tray so the bar does not fly away.
~ springbar | Push the end of the spring bar in with the tool, then ease the strap away from the lug.
- Fit the new one and pull gently to check that it has locked.

@item fridge | Fridge | 13
@care 6 | Clean the coils behind or under the fridge
@care 6 | Wipe the door seal
@care 3 | Defrost if the ice is thicker than 5 mm

@problem fr_cool | Not cold enough | cooling warm food freezer temperature
!! Throw away meat, milk and cooked food that has been above 5 °C (41 °F) for more than 2 hours.
? Is it set too warm, very full, or pushed tight against the wall?
> Set it up right | 1 | 10 | Thermometer | None
- Set the fridge to 4 °C (39 °F) and the freezer to −18 °C (0 °F).
~ temps | Put a thermometer in a glass of water on the middle shelf for the most honest reading.
- Leave 5 to 10 cm behind it for air.
- Do not block the air holes inside. Wait 24 hours and measure again.
? Does a sheet of paper slide out easily when the door is closed on it?
> Fix the door seal | 1 | 30 | Warm soapy water, hair dryer | Door seal
- Wash the rubber seal and dry it.
- Warm any bent part with a hair dryer on low and press it into shape.
- Test with paper all around the door. If it is torn, replace the seal.
~ paper | Close the door on the paper and pull. A good seal holds it.
? Are the coils behind or below covered in dust?
> Clean the coils | 1 | 30 | Vacuum cleaner, soft brush | None
! Unplug the fridge first. Edges can be sharp.
- Pull it out carefully, so the cable or water pipe is not trapped.
- Brush and vacuum the black coils. Do not bend the tubes.
~ coils | The coils are on the back or underneath. Leave a gap to the wall afterwards.
- Plug it in. If it is still warm after 24 hours, call a technician to check the compressor and gas.

@problem fr_ice | Too much ice | frost defrost freezer
? Is it a manual-defrost fridge with ice thicker than 5 mm?
> Defrost it safely | 1 | 240 | Towels, bowl of hot water | None
! Never chip ice with a knife. You can puncture the gas pipe and ruin the fridge.
- Move the food to a cool box. Unplug the fridge.
- Put a bowl of hot water inside and close the door. Change it every 15 minutes.
~ defrost | Hot water melts the ice safely. Sharp tools can pierce the gas pipe.
- Dry everything, plug it in, and wait until it is cold before you refill it.
? Does the door stay slightly open, or is the seal torn?
> Help the door close | 1 | 20 | Level | Door seal
- Move whatever is stopping the door.
- Raise the front feet a little so the door falls shut by itself.
~ tilt | With the front slightly higher, the door swings shut by its own weight.
- Clean the seal and test it with a sheet of paper.
~ paper | Close the door on the paper and pull. A good seal holds it.
? Is it a frost-free fridge with ice on the back wall?
> Auto-defrost has failed | 3 | 90 | None | Heater, sensor or timer
- Unplug it for 24 hours with the door open. This clears the ice for some days or weeks.
- If the ice comes back, a technician must test the defrost heater and sensor.

@problem fr_water | Water leaking | leak drain puddle
? Is there water inside, under the drawers?
> Unblock the drain hole | 1 | 20 | Warm water, cotton bud or soft straw | None
- Find the small hole at the back, at the bottom of the fridge wall.
- Clear it gently with a cotton bud or straw.
~ drainhole | The hole sits low on the back wall, under a small gutter.
- Pour in a little warm water. It should run away.
? Does the fridge have a water or ice dispenser?
> Check the water line | 2 | 30 | Torch, spanner | Filter or hose
! Unplug the fridge and close the water tap first.
- Pull it out and look for drops along the hose.
- Tighten the joints gently. Refit the water filter.
- Open the tap and watch for 10 minutes.
? Is the water coming from the tray underneath?
> Check the drip tray | 1 | 15 | Torch | Drip tray
! Unplug first.
- Slide out the tray if your model has one. Empty it, wash it and look for cracks.
~ driptray | The tray sits under the fridge, behind the bottom grille.
- Very humid weather can overfill it. Make sure the door closes well.

@problem fr_noise | Noisy or will not run | compressor buzzing clicking power
? Is it completely dead, with no inside light?
> Check the power | 1 | 10 | Lamp | None
- Test the socket with a lamp. Check the breaker.
~ lamp | A lamp is an easy way to test a socket.
- Plug the fridge straight into the wall, not an extension lead.
- After a power cut wait 5 minutes before you switch it on again.
? Does it rattle or vibrate?
> Stop the rattle | 1 | 10 | Level | None
- Adjust the feet until it stands firm.
~ feet | Screw each foot up or down until it stops rocking.
- Move it away from the wall and take things off the top.
- Separate bottles that touch inside.
? Does it click every few minutes but not cool?
> Compressor is not starting | 3 | 60 | None | Start relay, capacitor or compressor
! Do not open the box at the back. It can hold a charge.
- Unplug it, so the compressor is not damaged.
- Ask the technician to test the start relay first. It is cheap. A compressor is not.
- If the compressor is gone, use "Repair or replace" in this app.

@item washer | Washing machine | 11
@care 1 | Clean the filter and leave the door open after washing
@care 3 | Run an empty hot wash
@care 12 | Check the hoses for cracks

@problem wa_drain | Water will not drain | drain pump filter spin
!! Switch off and unplug first. The water inside can be very hot, so let it cool.
? Is the drain hose bent or squashed?
> Straighten the hose | 1 | 10 | None | Drain hose
- Pull the machine out a little and look behind it.
- Remove any kinks. The end of the hose should be 60 to 100 cm above the floor.
~ hose | The hose end must sit 60 to 100 cm above the floor, with no kinks.
- Run Drain or Spin.
? Can you find coins, hair or fluff in the filter?
> Clean the pump filter | 1 | 30 | Flat tray, towels | Filter if cracked
! Unplug. Let hot water cool down first.
- Open the small door at the bottom front. Put a tray and towels under it.
- If there is a thin hose, drain the water through it first.
- Turn the filter out slowly. Remove everything and rinse it.
~ pumpfilter | Tray first, then drain the small hose, then turn the filter out slowly.
- Turn the small wheel behind it with a finger. It should move in small jumps.
- Screw the filter in tight and run a short test.
? Does the pump only hum, or stay silent?
> Replace the drain pump | 3 | 60 | None | Drain pump
- Note the model number from the sticker inside the door.
- The pump is a common part and usually not expensive.
- Ask for the price with the part included before they start.

@problem wa_spin | Shakes, jumps or will not spin | vibration balance noise drum
? Is there one heavy thing or too much washing inside?
> Balance the load | 1 | 5 | None | None
- Stop the machine and spread the clothes out evenly.
~ load | A lump of wet clothes throws the drum off balance.
- Wash blankets alone and do not fill the drum to the top.
- Run Spin again.
? Does the machine rock when you push a corner?
> Level the machine | 1 | 20 | Spanner, level | Rubber feet
- Put it on a hard floor.
- Turn the feet until it does not rock. Then tighten the lock nuts.
~ feet | Screw each foot up or down until the machine is level, then lock the nut against the body.
- New machine? Remove the transport bolts at the back. They must come out before the first wash.
~ transport | Transport bolts are on the back. Turn them out with a spanner.
? Is there loud banging or a roaring noise, even when empty?
> Worn bearing or shock absorbers | 3 | 180 | None | Bearings, shock absorbers or belt
! Unplug before you put your hand in the drum.
- Turn the empty drum by hand. Grinding means the bearing is worn.
- Bearings take many hours of work, so compare the price with a new machine first.

@problem wa_leak | Leaks water | hose door seal puddle
!! Unplug the machine and close the water tap before you touch the water on the floor.
? Is it wet behind the machine?
> Fix the water hose | 1 | 20 | Pliers, towel | Inlet hose, rubber washer
- Close the tap. Unscrew the hose by hand or with pliers.
- Check the rubber washer inside. Replace it if it is flat or cracked.
~ washer | The rubber washer sits inside the hose end. Replace it if it is flat or cracked.
- Tighten again and open the tap slowly. Replace old hoses after about 5 years.
? Does it leak from the door?
> Clean the door seal | 1 | 15 | Cloth, warm soapy water | Door seal
- Pull the rubber fold open and remove hair, coins and fluff.
~ seal | Hair, coins and fluff collect in the bottom of the fold.
- Wipe the seal and the door glass.
- If there is a tear, the seal needs replacing.
? Does it foam over, or leak at the soap drawer?
> Use less soap | 1 | 15 | Old toothbrush | None
- Use the soap amount for your load, and only low-suds soap in a front loader.
- Pull out the drawer, wash it and brush the space behind it.
~ drawer | Most drawers have a release tab. Pull the drawer all the way out.
- Run one empty rinse.

@problem wa_on | Will not start | power door lock dead
? Are there no lights at all?
> Check the power | 1 | 10 | Lamp | None
! Dry hands only. If the plug is burnt or hot, do not use it. Call an electrician.
- Test the socket with a lamp. Check the breaker.
~ lamp | A lamp is an easy way to test a socket.
- Plug it in directly, without an extension lead.
? Are there lights, but the door does not click shut?
> Fix the door lock | 2 | 15 | Cloth, torch | Door lock
- Push the door firmly until it clicks. Look for trapped clothes.
~ catch | The hook on the door must click into the hole in the machine.
- Clean the catch and its hole.
- If it never clicks, the door lock needs replacing. Unplug before any work.
? Is it locked, paused or not filling with water?
> Clear locks and check the water | 1 | 15 | Pliers, old toothbrush | Inlet hose
- Hold the child-lock button for 3 to 5 seconds. Cancel any delayed start.
~ childlock | Hold the button with the lock symbol until the lock light goes off.
- Open the water tap fully.
- Close the tap again, unscrew the hose and rinse the small net inside it.
~ net | The small net filter sits inside the inlet at the machine. Pull it out gently with pliers.
- Still stuck? Write down the error code and look it up in the manual.
`;
if (typeof module !== "undefined") module.exports = GUIDES;
