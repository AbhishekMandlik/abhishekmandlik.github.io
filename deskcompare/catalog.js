'use strict';

const catalog = {
  monitors: {
    label: 'Monitors', icon: '▣',
    description: 'Compare screen size, resolution and inputs before choosing a display.',
    columns: ['Screen', 'Panel', 'Inputs / features', 'What to check'],
    tiers: [
      {id: 'under-5000', label: 'Under ₹5,000', products: [
        ['Zebronics ZEB-EA122', '21.5 in · Full HD', 'IPS', 'HDMI and DisplayPort', 'Check the exact model suffix and included cable.'],
        ['Frontech MON-0061', '19 in · HD', 'VA', 'HDMI and VGA', 'Fewer pixels for side-by-side documents than Full HD.'],
      ]},
      {id: '5000-10000', label: '₹5,000–₹10,000', products: [
        ['Acer EK220Q J0', '21.5 in · Full HD', 'VA', 'HDMI and VGA', 'Compact screen with tilt adjustment. Check stand height.'],
        ['Acer SA222Q', '21.5 in · Full HD', 'IPS', 'Built-in speakers; wall mount support', 'Consider it if you want speakers on a compact desk.'],
      ]},
      {id: '10000-20000', label: '₹10,000–₹20,000', products: [
        ['Acer SA272U P1', '27 in · QHD', 'IPS', 'Desktop display', 'Confirm the laptop output can drive QHD at your chosen refresh rate.'],
        ['Acer Nitro XV272U X1', '27 in · QHD', 'IPS', 'HDMI, DisplayPort and adjustable stand', 'Check the exact variant for its refresh rate over each input.'],
      ]},
    ],
  },
  hubs: {
    label: 'USB-C hubs & docks', icon: '⎓',
    description: 'Check whether your laptop supports video output and charging over USB-C.',
    columns: ['Expansion', 'Display output', 'Charging', 'What to check'],
    tiers: [
      {id: 'under-500', label: 'Under ₹500', products: [
        ['Portronics Mport 31C', 'USB-A ports', 'None', 'Data hub', 'For a keyboard, mouse or flash drive. Check which port supports 5 Gbps.'],
        ['Portronics Mport Mino C', '3 USB-A ports', 'None', 'Data hub', 'Useful for basic peripherals. Two of the ports are USB 2.0.'],
      ]},
      {id: '500-1000', label: '₹500–₹1,000', products: [
        ['Portronics Mport 8 (POR-2149)', 'USB, card readers and 100 Mbps Ethernet', '4K HDMI advertised', 'USB-C PD', 'Check the HDMI refresh limit and actual laptop charging wattage.'],
        ['Amkette 7-in-1 USB-C Hub', 'USB and SD/microSD', '4K HDMI advertised', 'Up to 100 W PD input', 'The laptop needs video-capable USB-C. Actual charging can be lower.'],
      ]},
      {id: '1000-3000', label: '₹1,000–₹3,000', products: [
        ['Flipkart SmartBuy FKSB-8HUB', '7-in-1 · up to 10 Gbps advertised', 'Check exact port layout', 'Up to 100 W PD input', 'Verify the display outputs on this exact variant.'],
        ['Portronics Mport One (9-in-1)', 'USB, SD and microSD', 'HDMI with display switch', 'USB-C PD', 'Check the switch behavior and supported display mode for your laptop.'],
      ]},
    ],
  },
  webcams: {
    label: 'Webcams', icon: '◉',
    description: 'Compare resolution, focus and privacy features for video calls.',
    columns: ['Resolution', 'Focus / framing', 'Connection', 'What to check'],
    tiers: [
      {id: 'under-2000', label: 'Under ₹2,000', products: [
        ['Lapcare Lapcam HD', '720p', 'Check exact variant', 'USB', 'Confirm the model code. Several Lapcam variants are listed.'],
        ['Kreo Owl Lite', '1080p', 'Check the framing', 'USB', 'Check whether its field of view fits your desk distance.'],
      ]},
      {id: '2000-5000', label: '₹2,000–₹5,000', products: [
        ['Logitech C270', '720p', 'Fixed focus', 'USB-A', 'For basic calls. Check whether your laptop needs a USB-A adapter.'],
        ['Logitech Brio 100', '1080p', 'Fixed focus', 'USB-A', 'Includes a privacy shutter. Verify the mount fits your display.'],
        ['Lenovo 300 FHD', '1080p', 'Fixed focus', 'USB-A', 'Check framing before using it in a tight workspace.'],
      ]},
      {id: '5000-10000', label: '₹5,000–₹10,000', products: [
        ['Logitech Brio 300', '1080p', 'Fixed focus', 'USB-C', 'A privacy shutter and USB-C can suit a laptop-first setup.'],
        ['Logitech C920 HD Pro', '1080p', 'Autofocus', 'USB-A', 'Consider it when you move closer to the camera during calls.'],
      ]},
    ],
  },
  headphones: {
    label: 'Headphones', icon: 'Ω',
    description: 'Compare wearing style, active noise cancellation and advertised battery life.',
    columns: ['Fit', 'Noise cancellation', 'Advertised playback', 'What to check'],
    tiers: [
      {id: 'under-2000', label: 'Under ₹2,000', products: [
        ['TRIGGR Trinity 2', 'Headband', 'Call ENC listed', 'Up to 50 hrs', 'Call noise suppression and listening ANC are separate features.'],
        ['Leaf Bass X414', 'Headband', 'Check listing', 'Up to 50 hrs', 'Check earcup dimensions if fit matters.'],
      ]},
      {id: '2000-5000', label: '₹2,000–₹5,000', products: [
        ['Sony WH-CH520', 'On-ear', 'No ANC', 'Up to 50 hrs', 'Consider whether you prefer pads that sit on your ears.'],
        ['JBL Tune 520BT', 'On-ear', 'No ANC', 'Up to 57 hrs', 'Compare on-ear fit and device switching against the Sony.'],
        ['Soundcore Q20i', 'Over-ear', 'Hybrid ANC', 'Up to 60 hrs with ANC off', 'Check battery claims with ANC enabled when comparing commute use.'],
      ]},
      {id: '5000-10000', label: '₹5,000–₹10,000', products: [
        ['JBL Tune 770NC', 'Over-ear', 'Adaptive ANC', 'Up to 70 hrs with ANC off', 'Check earcup fit and laptop-to-phone switching.'],
        ['Sony WH-CH720N', 'Over-ear', 'ANC', 'Up to 50 hrs with ANC off', 'Check ANC battery life and comfort for your intended use.'],
      ]},
      {id: '10000-20000', label: '₹10,000–₹20,000', products: [
        ['Sennheiser Accentum Wireless', 'Over-ear', 'Hybrid ANC', 'Up to 50 hrs claimed', 'Battery-focused wireless option. Check wired connection requirements.'],
        ['JBL Live 770NC', 'Over-ear', 'Adaptive ANC', 'Up to 65 hrs with ANC off', 'Includes a detachable audio cable. Compare battery using the same ANC setting.'],
      ]},
      {id: '20000-plus', label: '₹20,000 and above', products: [
        ['Sony WH-1000XM5', 'Over-ear', 'Adaptive ANC', 'Up to 30 hrs with ANC on', 'Multipoint and 3.5 mm input. The cups swivel flat for storage.'],
        ['Bose QuietComfort Ultra (2nd Gen)', 'Over-ear', 'Adjustable ANC', 'Up to 30 hrs with ANC on', 'USB-C audio and folding hinges. Immersive Audio reduces runtime.'],
      ]},
    ],
  },
};

// Add approved Flipkart affiliate URLs keyed by the matching model name.
const affiliateLinks = {};
