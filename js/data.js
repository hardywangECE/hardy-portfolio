// ---------------------------------------------------------------------------
// Site content. Edit this file to update text without touching markup/JS.
// Anything marked "Add project details here" is a placeholder — the resume
// PDF only had a full writeup for the Steering Wheel PCB project, so eNav
// and PCB1 need a couple of bullet points from you.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Hardy Wang",
  role: "Electrical Engineering — Hardware & Embedded Systems",
  tagline: "PCB design, embedded firmware, and power electronics.",
  email: "wanghardy56@gmail.com",
  linkedin: "https://www.linkedin.com/in/hardy-wang-658008316",
  github: "", // add your GitHub profile URL
  resumeFile: "assets/Hardy_Wang_Resume.pdf",
  location: "Vancouver, BC · Toronto, ON",
  bio: [
    "Electrical Engineering student at the University of British Columbia, focused on hardware design, PCB layout, and embedded systems.",
    "Currently building fleet-deployable sensor hardware at e-Radio, designing the steering-wheel electronics for UBC Solar Car, and supporting BOM/ML-data workflows at Aecon Group.",
    "Comfortable across the full stack of a board: schematic capture, layout and routing, bring-up and debug on the bench, and the firmware that runs on it.",
  ],
};

export const education = [
  {
    school: "University of British Columbia",
    location: "Vancouver, BC",
    degree: "Bachelor of Applied Science in Electrical Engineering",
    dates: "Sept 2024 – Dec 2028 (expected)",
  },
];

export const skills = {
  Computer: ["C/C++", "JavaScript / TypeScript", "MySQL", "Python", "MATLAB", "Arduino", "SystemVerilog", "RISC-V Assembly"],
  Software: ["Git", "Google Colab", "VS Code", "SolidWorks", "STM32CubeIDE", "Altium Designer", "AutoCAD", "LTspice", "FreeRTOS"],
  Electrical: ["PCB Design / Debugging", "Wire Harnessing", "Power Electronics", "THT / SMD Soldering"],
  "Bench Tools": ["Multimeters", "Oscilloscopes", "Function Generators", "Bench Power Supplies", "Circuit Design & Components"],
  Communication: ["CAN", "SPI", "I2C", "UART"],
};

export const experience = [
  {
    role: "Hardware Engineering Intern",
    company: "e-Radio Inc.",
    location: "Toronto, ON",
    dates: "May 2026 – Present",
    bullets: [
      "Wrote the ESP32 firmware for an RF sensor board that sweeps 101 channels and logs to microSD with an RTC timestamp, adding a 500 ms warm-up that fixed an 8 to 15 dB first-sweep error.",
      "Made the node survive unattended field use with a watchdog, I2C bus recovery, a boot-loop safe mode and CRC-16 record checks, plus a serial PASS/FAIL self-test to verify each board at bring-up.",
      "Took the board from schematic through layout, fab and SMT assembly (20 units via JLCPCB) and recovered a failed clock with a 0 ohm jumper rework instead of scrapping boards.",
    ],
  },
  {
    role: "Power and Signals Designer",
    company: "UBC Solar Car",
    location: "Vancouver, BC",
    dates: "Sept 2025 – Present",
    bullets: [
      "Own the steering wheel board (STM32F103, 7 driver inputs, CAN/UART/I2C) end to end on a team of about 8 engineers, delivering a race-ready Rev 3.0 unit including a 4-layer iteration.",
      "Selected components against performance, availability and the team budget, keeping the BOM in line, then hand assembled and reworked prototypes between revisions.",
      "Validated each board against system power and safety requirements in Altium design checks and bench tests, and synced weekly with the mechanical and software subteams on interfaces, keeping integration on track across the team of about 8.",
    ],
  },
  {
    role: "Project Technician Intern",
    company: "Aecon Group Inc.",
    location: "Toronto, ON",
    dates: "May 2026 – Present",
    bullets: [
      "Reviewed electrical Bills of Materials against engineering design standards, catching component mismatches before they reached procurement.",
    ],
  },
];

// Each project can optionally point at a `.step` file for the interactive
// 3D viewer. Paths are relative to the site root.
export const projects = [
  {
    id: "steering-wheel",
    name: "Steering Wheel PCB",
    tool: "Altium Designer",
    dates: "Dec 2025 – May 2026",
    summary:
      "Steering wheel interface board for UBC Solar Car — CAN bus driver input, opto-isolated switching, and JTAG debug.",
    bullets: [
      "Designed a steering wheel interface PCB in Altium Designer, implementing differential pair routing for CAN bus communication and discrete driver inputs including horn, push-to-talk, regenerative braking, and display controls.",
      "Led schematic design, component selection, and PCB layout, optimizing board size, connector orientation, and switch placement to match updated steering wheel geometry.",
      "Updated MCU programming and debug support from ST-Link to JTAG, ensuring proper STM32 pin routing, signal integrity, and test access.",
      "Mitigated noise and EMI through opto-isolation and dedicated return paths, protecting sensitive MCU logic from high-transient signals.",
    ],
    tags: ["Altium Designer", "STM32", "CAN Bus", "EMI Mitigation"],
    layoutNotes: [
      "Carved a power-pour cutout beneath the CAN High/Low differential pair to keep the matched routing clear of the surrounding ground/power fill.",
      "Added a power-pour cutout on the noisy side of the opto-isolated Push-to-Talk circuitry, keeping its high-transient signal from coupling into the plane.",
      "Grouped the four momentary switch inputs (Horn, Push-to-Talk, Cruise Control, Next Page) symmetrically around the CAN connector, keeping each debounce return path short.",
    ],
    images: [
      { src: "assets/img/steering-wheel-layout.webp", caption: "2D layout in Altium — CAN bus, cruise control, horn, and push-to-talk zones labeled." },
      { src: "assets/img/steering-wheel-assembly.webp", caption: "Hand-populating prototype boards." },
      { src: "assets/img/steering-wheel-populated.webp", caption: "Assembled and hand-soldered steering wheel board." },
    ],
    // In-depth write-up shown in a dropdown on the project card. Drawn from the
    // Rev 3.0 design review doc, design justifications, and reflection.
    deepDive: [
      {
        title: "Scope",
        items: [
          "Ensure the board size and the layout of the buttons and switches are to the drivers' liking. The previous steering wheel was not ideal in terms of natural-feeling operation, because of how narrow the board was along with the input selection.",
          "Proper input selection for intuitive feel and durability, especially the switches for cruise control and turn signal. The previous turn signal switch would constantly break, commonly when the driver was getting out of the car as fast as they could during scrutineering.",
          "Add a double-digit hex display to act as a speedometer. The DRD sits somewhat behind and to the left of the wheel and can't be moved because of wiring and connector factors, so the display gives the driver a more natural secondary indication of speed.",
          "Account for the switch from ST-Link to JTAG. It is more convenient for flashing, and lets us work from VS Code instead of STM32CubeIDE.",
          "Third revision of the steering wheel, running from December to April (full bring-up and testing).",
        ],
        figures: [
          { src: "assets/img/str-input-layout.webp", caption: "Layout sketch for the driver inputs, drawn before routing: turn signal and cruise rockers, horn, PTT, next page, regen, hex display, JTAG, and the 8-position connector." },
        ],
      },
      {
        title: "Requirements and what could go wrong",
        items: [
          "The board has to fit its compartment, so the dimensions and shape come from the mechanical subteam (VDX), and all connectors are right angle.",
          "No signals in an undefined state (neither steadily high nor low), so the microcontroller never gets confused.",
          "All components must be mechanically strong, ideally through hole, because the board sees a lot of wear and tear.",
          "Board height equal to or less than Rev 2.0, since a thick centre makes the wheel uncomfortable to operate and harder for VDX to case.",
          "All components rated for the 80°C environment the board will see.",
          "Regulations that touch the board: the horn is operated from the steering wheel, the driver needs hands-free push-to-talk communication, and the wheel needs easy-to-operate turn signals, horn, and other controls.",
          "Physical movement: components need to be well soldered so nothing comes loose, and connectors and headers need to be well connected (tape or zip ties to keep them from moving).",
          "STM32 damage: every pin has to be routed properly and suited for its power magnitude and purpose.",
          "Communication protocols becoming dysfunctional: needs proper isolation, and sensitive signals routed so they get no interference from noisy areas.",
          "Voltage spikes: proper use of capacitors and possibly other components. Power and ground test pins also can't sit next to each other.",
        ],
      },
      {
        title: "Buttons and switches",
        intro: "For the most part I aimed for flatter, flush buttons, since that is what you find on most commercial cars and flush buttons may wear less than the previous ones that stuck out. I also tried to opt away from toggle switches because their long actuator is prone to frequent impacts. Everything was run past the previous drivers.",
        items: [
          "<strong>Turn signal.</strong> Chose the GRB258I01BB rocker (ON-OFF-ON). It was the rocker on STR Rev 1, and a large, solid rocker can take more trauma than a toggle. Mounted vertically on the back of the board, it flips up and down instead of reaching left and right, and a rear-facing part gets hit less often than a front-facing one. The drivers agreed: the toggle on a past car was fragile and broke twice, the slide switch was annoying for this, and the most important thing was not having to shift a hand to signal.",
          "<strong>Horn, push-to-talk, next page.</strong> My top pick is the KS11R22CBD: a square button with a large body and a short actuator, in black, green, red, and yellow so each button can be its own colour and the driver can tell them apart. I compared it against the flush 1241.1108.7097 and 1241.1110.7097 family, which sit very low to the board, but the drivers preferred the larger, higher-sitting button because they want to feel the buttons, especially horn and next page.",
          "<strong>Cruise control and regen.</strong> These are only touched a few times each shift, so I looked at smaller inputs out of common reach: the GPTS203211B button (thick body, wide base) and the SM0320102 slide switch (shorter, wider actuator, pinkish-red so its state is easy to see). Cruise control 'set' works off a change in the switch's state rather than the state it is in, and a latching switch resists accidental inputs better than a momentary one. The drivers preferred the slide switch: it is harder to accidentally press and easier to check what setting it is on.",
          "<strong>Colours.</strong> Cruise control (yellow) and horn (red) get bolder, more serious-looking buttons because accidental inputs matter most there: I don't want the car unintentionally set to a speed, and the horn is meant to be used as a safety-critical device. PTT (black) and next page (green) get milder colours since they are less important by comparison.",
        ],
      },
      {
        title: "Circuit justifications",
        items: [
          "<strong>CAN.</strong> Moved from the MCP2551-I/SN (5V supply, single 120 ohm termination) to the TCAN332DR, which runs from 3V and uses split termination: two 60 ohm resistors with a capacitor to ground between them. The twisted pair has a characteristic impedance of 120 ohms, and it has to be terminated at the end node or the signal reflects back, which can show up as distortion and CAN errors. The capacitor gives common-mode noise a low-impedance path to ground, which improves EMI performance.",
          "<strong>Horn isolation.</strong> HORN+ and HORN_EN come from and go to the supplemental board and are high-noise, automotive-level signals that can't go into the STM32, so an optocoupler (an LED and a phototransistor) communicates without an electrical connection, preventing voltage spikes, inductive load noise, and ground loops. When the button is pressed, the LED lights the phototransistor, which pulls HORN_MCU to ground, and the MCU reads it low to mean the horn is on. The horn itself is handled on the supplemental board; this signal is there so the STM32 can track how long the horn is held. A DNP 0 ohm resistor is in place for testing and debugging.",
          "<strong>Push-to-talk.</strong> PTT and the microphone audio share the same physical audio pin. The radio monitors that pin for a voltage change, and pressing PTT shorts it to analog ground, switching the radio module from receive to transmit. When that happens the radio module emits a lot of EMI that can couple into other digital signals on the board, which is why the PTT line gets a power-pour cutout.",
          "<strong>Hex display.</strong> A secondary speedometer, since speed is hard to read on the DRD from where it sits (to the left and behind the wheel), and it can't simply be moved because its connector is on one side and it would need a redesign. A driver IC talks to the STM32 over I2C, which saves a large number of STM32 pins and a lot of MOSFETs. I picked the HDSP-5523: the HDSP family is a double-digit hex display that comes common cathode or common anode, and the 5523 is the common cathode red part. Common anode is usually technically more efficient (it is easier to pull pins to ground than up, and a driver sourcing current adds internal voltage drop), but with a hex display it needs at least one driver pin rated for enough current to light every segment at once, which is why most hex display driver ICs are built for common cathode. The driver IC I chose runs the dual-digit common cathode setup, is designed for driving multiple hex displays, and costs $2.91 against roughly ten times that for comparable parts. RSET, which sets the reference current for each segment, comes from the driver datasheet's recommendation for a 3.3V supply at 10 mA per segment with the red display's 2V forward voltage.",
          "<strong>Power.</strong> A buck converter feeds an LDO (TLV75533, 500 mA, 0.238 V dropout at max current), with capacitor and inductor values taken from the datasheets. The inductor stores energy while the converter's switch is on and releases it when off, smoothing the output. Input capacitors stop noise propagating backwards and oppose dips on the 12V rail, and output capacitors manage ripple and keep the LDO from oscillating. The 3.3V and 5V rails each get a power indication LED.",
          "<strong>Debounce.</strong> Every button and momentary switch goes through an RC filter. Without it the signal bounces on release and can be read as several inputs, so one click on the increment/decrement rocker could add multiple steps to the speed. The resistor limits how fast current flows, the capacitor resists sudden voltage changes, and the delay is set by t = R x C. After review I moved the filter capacitors as close as possible to the MCU pins.",
          "<strong>MCU.</strong> 100 nF on each VDD pin for fast transients plus 10 µF of bulk on the 3.3V rail, to prevent glitches, resets, and ADC noise. An external 8 MHz crystal (CAN needs precise timing) that the STM32's PLL multiplies to the 72 MHz it is rated for, which is plenty for the GPIO, UART, and CAN work. A 0 ohm resistor on the clock leaves room to add a small resistor if the crystal causes EMI, or to debug a clock that won't start. The reset button is pulled high through 10k with 100 nF to debounce it, and boot headers pick between main flash and system memory.",
          "<strong>Debug LED.</strong> Driven by an N-channel MOSFET, which switches faster with less voltage drop and less heat than a P-channel. The 1k limits the current into the gate and the 10k pull-down keeps the output deterministic.",
          "<strong>Common values.</strong> 1k and 10k are good middle grounds (too low generates heat and wastes power, too high is noisy, slow, and sensitive to interference): 10k for pull-ups and pull-downs, 1k for gate resistors and signal protection. 0 ohm resistors allow flexibility and make debugging easier, for example measuring current or isolating a component. 100 nF is the go-to decoupling capacitor and 4.7 µF a good bulk value.",
          "<strong>Supplemental battery voltage reader (removed).</strong> I selected the INA219 for this: it runs from 3.0 to 5.5V, measures up to 26V and current through a shunt, digitizes both with an integrated 12-bit ADC, and talks I2C so it wires straight to the STM32. It was removed from Rev 3.0 because the quick connect is only 8 positions and reading the supplemental battery would need its ground reference as well.",
        ],
        figures: [
          { src: "assets/img/str-can-termination.png", caption: "CAN split termination: two 60 ohm resistors with a capacitor to ground between them." },
          { src: "assets/img/str-dcdc.png", caption: "Buck converter stage, with its input and output capacitors and inductor." },
          { src: "assets/img/str-ldo.png", caption: "TLV75533 LDO from 5V to 3.3V." },
          { src: "assets/img/str-debounce.png", caption: "Button debounce: pull-up, series resistor, and RC filter to ground (next page shown)." },
          { src: "assets/img/str-horn-opto.png", caption: "Horn isolation through an optocoupler, with the DNP 0 ohm resistor for debugging." },
          { src: "assets/img/str-ptt-radio.png", caption: "Radio connectors: PTT is shorted to analog ground when pressed, and MIC shares the same audio pin." },
          { src: "assets/img/str-debug-led.png", caption: "Debug LED driven through an N-channel MOSFET." },
        ],
      },
      {
        title: "Bring-up test plan",
        items: [
          "<strong>Before power.</strong> Continuity test on all the signals to make sure nothing was shorted in manufacturing.",
          "<strong>After assembly.</strong> Check for shorts across the hex driver IC, the power switching IC, and the STM32. Make sure every through-hole part (buttons, rockers, hex display, JTAG connector) is soldered well and lies flat. Run continuity tests on the buttons and rockers, and confirm the PTT circuitry works with the radio circuitry.",
          "<strong>Power on.</strong> Make sure all the power indication LEDs in the top right of the board turn on.",
          "<strong>Embedded testing.</strong> Test the debug LED, send I2C to the hex driver IC and try several RSET values to see which gives the best brightness, make sure every button and rocker signal is read properly by the STM32, and test that the STM32 can receive and transmit CAN.",
        ],
      },
      {
        title: "Design review feedback that changed the board",
        items: [
          "Moved the mounting holes into the corners and the buttons farther from the rockers, so a button can be reworked with a heat gun without melting a rocker.",
          "Connected the buck converter's ST pin to a GPIO to get extra diagnostic data on the power system for free.",
          "Added test points (PTT_MCU, PTT_EN, I2C, IRQ), kept power rail test points from sitting next to each other, and added silkscreen labels for each signal on the 8-position connector.",
          "Added notes beside the circuitry explaining what it does, such as whether an MCU pin reads high or low when a switch is pressed.",
          "Replaced 1-position headers, which are much harder to solder, with combined headers.",
          "Swapped the hex display to a common cathode part after the first one bought (common anode) didn't work, then fixed a swapped decimal point and digit select and rerouted.",
          "Replaced an out-of-stock buck converter and changed a 500 ohm resistor to the more common 510 ohm.",
        ],
      },
      {
        title: "Issues and what I would do differently",
        items: [
          "<strong>Supplemental voltage reading.</strong> Beyond the connector limit, I would have gone faster if I had written the design justification for the voltage-reading IC as I went. Communicating my thought process earlier would also have caught mistakes in the schematic sooner.",
          "<strong>Hex display speedometer.</strong> The requirement came in midway, once it was realized the DRD's position on the car would make it hard for drivers to consistently see their speed. It was a great addition, but routing took weeks to reach a somewhat clean iteration, still with a decent number of jumpers and signals hopping to the ground plane so the VDDA pour could reach the driver IC and its pull-up resistors. It improved my skills as a PCB designer, and showed me the value of multi-layer boards, which are far more efficient in time and EMI management. (Routing around the display is shown below.)",
          "<strong>Unspotted CAN schematic issue.</strong> A short between two headers in the CAN schematic tied CAN_H to the capacitor between them, which would have forced termination onto the STR with no flexibility to move to another board. It was caught right at the end, after the board was already ordered, and the order was put on hold. To prevent that, I need to be more careful and run more in-depth checks on every detail of the board, even when ordering is far away.",
          "<strong>Next revision.</strong> Next up is combining the DRD with the STR and adding hand-controlled acceleration. With the routing hold-ups on Rev 3.0, I expect it to benefit from more layers, which are generally more effective for EMI management and organization. I also want to spend more time reading datasheets, since I missed details on a few ICs that affected how usable they were, and to write design justifications earlier so leads aren't left questioning what the board does.",
        ],
        figures: [
          { src: "assets/img/str-hex-routing.png", caption: "Layout around the hex display and its driver, the routing that took weeks to clean up." },
        ],
      },
    ],
    model: "assets/models/steering-wheel.glb",
  },
  {
    id: "enav",
    name: "eNav",
    tool: "Altium Designer",
    dates: "May 2026 – Present",
    summary:
      "Custom RF receiver PCB for a 20-unit ambient-RF data collection fleet — Si4732 FM tuner, ESP32 carrier, RTC, and SD logging, engineered for unattended field deployment.",
    bullets: [
      "Designed a fleet-deployable embedded sensor node around an ESP32 carrier, Si4732 FM receiver, RTC, and SD storage, targeting a $50 BOM across a multi-unit production run.",
      "Completed schematic-to-layout PCB design and routing for a two-layer board, released for fab and SMT assembly.",
      "Selected the SMA antenna front-end and designed its matching network, tuning component values on the bench for even gain across the whole FM band rather than a narrowband peak.",
      "Diagnosed and resolved an ADC/WiFi radio resource conflict at the SoC level, routing analog sensing to ADC and firmware-gating RF transmission to eliminate noise coupling into sensitive analog signal paths.",
    ],
    tags: ["Altium Designer", "ESP32", "RF Impedance Matching", "PCB Layout"],
    layoutNotes: [
      "Cut a notch in the board outline next to the ESP32's onboard WiFi module so no copper or plane sits underneath it, keeping the antenna's near-field clear during data uploads.",
      "Isolated the Si4732 RF receiver from every high-noise net on the board — the I2C bus, the WiFi module, and other digital switching — rather than relying on shielding alone.",
      "Added power-pour cutouts wherever the layout allowed, prioritizing a clean RF front end over maximum plane coverage.",
    ],
    images: [
      { src: "assets/img/enav-layout.png", caption: "2D layout in Altium — ESP32 carrier, RTC, and microSD sections labeled." },
      { src: "assets/img/enav-bringup.webp", caption: "Bringing up the eNav board." },
    ],
    future:
      "Next revision: replace the ESP32 DevKitC carrier with a bare STM32 MCU. Dropping the dev-board module cuts real per-unit BOM cost, and STM32's ADC blocks aren't time-shared with a radio the way the ESP32's are — sidestepping the ADC/WiFi conflict this revision needed a firmware workaround for. Its deep-sleep current is also a better starting point if the fleet moves to battery power.",
    model: "assets/models/enav.glb",
  },
  {
    id: "pcb1",
    name: "Driver Fan Controller Board",
    tool: "Altium Designer",
    dates: "",
    summary:
      "Fixed-speed driver fan controller board, simplified from an earlier PWM-based design and hardened with back-EMF protection and mis-connection-proof connectors.",
    bullets: [
      "Simplified the board from a PWM-based speed-control design to a fixed-speed switched circuit, removing the 555 timer, potentiometer, and associated PWM components to cut size and complexity.",
      "Added a Schottky rectifier diode across the fan terminals for back-EMF protection, sized with margin above the fan's actual operating current and voltage.",
      "Specified color-differentiated, right-angle power and fan connectors to prevent mis-connection and reduce wire strain versus a prior vertical-connector revision.",
      "Validated the board with continuity checks before power-up, functional testing under load on a bench supply, and measured diode forward-voltage drop against datasheet spec to confirm component selection.",
    ],
    tags: ["Altium Designer", "Power Electronics", "Connector Design", "Bench Validation"],
    model: "assets/models/pcb1.glb",
  },
];
