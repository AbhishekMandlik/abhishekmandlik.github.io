'use strict';

const modelDetails = {
  'Zebronics ZEB-EA122': [
    'A compact Full HD screen for a laptop that needs more room for documents and spreadsheets. The IPS panel is worth considering when you sit off-centre or need to share the screen with someone nearby.',
    'Check the suffix on the retailer listing and the cable in the box. A USB-C-only laptop will need a compatible adapter or hub, and a monitor arm depends on the mounting pattern.',
  ],
  'Frontech MON-0061': [
    'A small secondary screen for chat, reference documents or an older PC. HDMI and VGA make it a useful model to consider for machines with different generations of video output.',
    'Its HD resolution has less working space than the Full HD Zebronics. If you plan to read dense sheets or display two windows side by side, decide whether the lower cost is worth the extra scrolling.',
  ],
  'Acer EK220Q J0': [
    'A compact Full HD desktop display when you mainly need another screen for browsing and office work. A tilt adjustment helps aim the panel if you are sitting directly in front of it.',
    'Check the full EK220Q suffix before relying on a refresh-rate or port claim. If you need the top edge at eye level, measure the desk or allow room for a riser.',
  ],
  'Acer SA222Q': [
    'A compact IPS alternative to the EK220Q for shared desks and occasional media. Its built-in speakers can keep the setup simple for notifications or a short video.',
    'Speakers taking up no desk space can be useful, but their presence says little about volume or clarity. Confirm the mounting pattern, included HDMI cable, and exact model suffix before ordering.',
  ],
  'Acer SA272U P1': [
    'A 27-inch QHD display for code, documents and a browser side by side. The extra pixels compared with 27-inch Full HD give you room to try a comfortable text size without giving up as much workspace.',
    'Check the depth of the stand and the available space behind your desk. Confirm the monitor, laptop output and any hub all support the resolution and refresh rate you want.',
  ],
  'Acer Nitro XV272U X1': [
    'A 27-inch QHD option for someone who wants one display for work and gaming. The adjustable stand is useful if you change seating positions or prefer to avoid buying an arm.',
    'Check the complete Nitro model code. The maximum refresh rate may depend on whether you use HDMI or DisplayPort; verify the GPU, cable and selected port together to avoid a lower mode than expected.',
  ],
  'Portronics Mport 31C': [
    'An inexpensive way to plug a USB-A mouse, keyboard and flash drive into a USB-C laptop. Reserve the fastest port for a flash drive and use slower ports for accessories with small data needs.',
    'This is a data hub. If your desk setup also needs HDMI, Ethernet or laptop charging, choose a hub that explicitly lists those features.',
  ],
  'Portronics Mport Mino C': [
    'A small hub for a laptop bag when you occasionally need to plug in several USB-A devices. It works best with basic inputs such as a mouse, a keyboard or a wireless receiver.',
    'Two ports are USB 2.0, so check which port to use for large file transfers. Consider a hub with separate power if you routinely connect power-hungry accessories.',
  ],
  'Portronics Mport 8 (POR-2149)': [
    'A single adapter for a monitor, wired network, cards and ordinary USB accessories. This can suit a home desk where one display and a few peripherals are all you need.',
    'The stated Ethernet speed is 100 Mbps. Check whether the monitor can run at your desired resolution and refresh rate and how much charging power reaches the laptop after the hub takes its share.',
  ],
  'Amkette 7-in-1 USB-C Hub': [
    'Suited to a laptop desk that needs one HDMI display and occasional SD or microSD transfers. A separate compatible charger can power the setup through the hub’s PD input.',
    'The advertised PD input is a ceiling. Verify actual host delivery, HDMI refresh at 4K and the laptop’s USB-C video capability before planning a one-cable setup.',
  ],
  'Flipkart SmartBuy FKSB-8HUB': [
    'An option for users who frequently swap faster USB accessories and want a compact desk dock. Start with your required ports, then compare this exact FKSB-8HUB listing against that checklist.',
    'The headline transfer speed may apply to a particular port. Verify port functions individually, especially display output, data versus charging on USB-C and the power actually delivered to the host.',
  ],
  'Portronics Mport One (9-in-1)': [
    'Consider this for a desk with a mix of USB peripherals, camera cards and an HDMI display. The advertised HDMI switch may be useful if you need quick control of the display connection.',
    'Check the manual for the exact switch behavior and whether the intended screen mode is supported on your operating system. A higher port count alone is not evidence of support for multiple independent displays.',
  ],
  'Lapcare Lapcam HD': [
    'A basic camera for occasional calls on a desktop that has no webcam. If the room is fairly bright and you only need a straightforward face shot, 720p may be enough.',
    'Compare the full Lapcare model code and the listing’s microphone details. Check the mount before ordering if your monitor has a very thin top bezel or an unusual back panel.',
  ],
  'Kreo Owl Lite': [
    'Consider it for a low-cost 1080p setup for online classes or meetings. An external camera is also useful when you use a laptop closed with a separate monitor.',
    'Resolution tells you how many pixels it captures, while lighting and focus determine how useful they are. Check the viewing angle, return terms and any independent low-light samples for your room conditions.',
  ],
  'Logitech C270': [
    'A basic fixed-focus 720p camera for someone sitting at a steady distance from the desk. Its USB-A connection is simple for desktops and for laptops with a free full-size USB port.',
    'If you need to show paper or objects close to the lens, a fixed-focus camera gives you less flexibility. A thin USB-C-only laptop may need an adapter.',
  ],
  'Logitech Brio 100': [
    'A 1080p option for a straightforward head-and-shoulders video call. The physical shutter is useful when it lives on a shared or always-connected workstation.',
    'It uses fixed focus and USB-A, so check how far from the screen you sit and whether an adapter is required. Plan to use a separate microphone if sound quality matters more than convenience.',
  ],
  'Lenovo 300 FHD': [
    'A full-HD camera to consider when replacing a low-resolution laptop webcam or adding video to a desktop. It can work for a desk with enough room to position the camera accurately.',
    'Try to confirm the expected framing first. A wide view can be helpful for two people but can show more of the background than you want for a solo meeting.',
  ],
  'Logitech Brio 300': [
    'A good spec match for a USB-C laptop and regular desk calls. A built-in privacy shutter makes it straightforward to cover the lens when not in use.',
    'Focus is fixed, so check whether your usual sitting distance gives you the framing you need. Consider autofocus if you regularly hold up notes, drawings or product samples.',
  ],
  'Logitech C920 HD Pro': [
    'The autofocus is worth considering for meetings where your distance to the camera changes. Use it for a simple 1080p desk setup with a USB-A connection.',
    'If you primarily sit in one position, compare the price with a fixed-focus option. Check the exact C920 variant, the included mounting options and USB compatibility.',
  ],
  'TRIGGR Trinity 2': [
    'An entry-level wireless option for listening at home or switching between a laptop and phone. Its advertised dual pairing is the feature to compare if you regularly juggle both devices.',
    'The listing’s ENC concerns calls. For flights or noisy buses, look for explicit listening ANC. Check charging connector, ear cushion dimensions and mic samples before choosing it for daily meetings.',
  ],
  'Leaf Bass X414': [
    'A budget wireless headset to consider if you want a long advertised runtime and app-based sound controls for casual music or video. Check which features work with your phone before relying on the app.',
    'If you wear headphones for several hours, look closely at weight, earcup clearance and pad material. Assess microphone recordings separately if work calls are the main use.',
  ],
  'Sony WH-CH520': [
    'A straightforward Bluetooth option for calls, music and podcasts at home. The on-ear pads keep the headset compact, and the advertised 50-hour runtime is useful when you can go days between charges.',
    'The pads sit against your ears, which can feel different from over-ear pads with glasses or during long sessions. For commuting with active noise cancellation, compare the over-ear Q20i.',
  ],
  'JBL Tune 520BT': [
    'Choose this as an on-ear alternative to the CH520 if you want the JBL app or its advertised 57-hour playback. Device switching is relevant if you go from laptop meetings to phone audio.',
    'Try the fit if possible, especially if you wear glasses. For noisy commutes or shared offices, judge whether padding alone gives enough isolation before choosing it over an ANC model.',
  ],
  'Soundcore Q20i': [
    'An over-ear option with hybrid ANC for buyers who want to add noise cancellation at this tier. It is a useful comparison point against compact on-ear models when your priority is listening on buses or in a shared room.',
    'The 60-hour headline is for ANC off. Compare battery with ANC enabled, and look separately at call mic samples, earcup clearance and portable size.',
  ],
  'JBL Tune 770NC': [
    'A combined work and commute option with adaptive ANC, multipoint and an over-ear design. Consider it when you want to leave the headphones paired with a laptop and phone instead of reconnecting manually.',
    'The longest advertised run time is with ANC off. Check cup dimensions, especially if your ears touch pads on compact over-ear models. Confirm wired microphone support if you need wired calls.',
  ],
  'Sony WH-CH720N': [
    'A wireless ANC choice for a commute and a desk in the same day. Its lighter design is worth considering if you spend long periods at your desk and want the option of ambient listening outside.',
    'Compare runtime with ANC on against the JBL 770NC. If the primary use is microphone-heavy meetings, sample a noisy-room recording instead of inferring voice quality from the headphone ANC.',
  ],
  'Sennheiser Accentum Wireless': [
    'A battery-focused over-ear model for music at work and on longer trips. Sennheiser lists hybrid ANC, an app EQ and up to 50 hours of playback, which makes it worth considering if you want fewer charging stops.',
    'Check the base Accentum Wireless model against the Accentum Plus before ordering. The included USB-C cable and supported connection modes matter if you need a wired connection to a laptop or seat-back screen. Compare cup fit and app controls in your own use case.',
  ],
  'JBL Live 770NC': [
    'A flexible all-day option if you want one headphone for desks, phones and commuting. The adaptive ANC and ambient mode give you control over how much surrounding sound to let in, and the box includes a detachable audio cable for wired playback.',
    'The 65-hour headline is for playback with ANC off; compare the mode you will actually use. If you’re buying mainly for calls, verify the sound of its mic in a noisy room and whether the cable supports the call workflow you need.',
  ],
  'Sony WH-1000XM5': [
    'A premium model for a mix of commuting, flights and laptop work. The combination of active noise cancellation, ambient mode, multipoint and the included 3.5 mm audio cable covers several ways to listen. Sony rates music playback at up to 30 hours with noise cancellation enabled.',
    'The cups swivel flat, so check the carrying-case dimensions if space in your bag is tight. If you use two Bluetooth devices, check how the pairing setup interacts with your preferred codec. Try the fit with glasses if you rely on a stable seal for ANC.',
  ],
  'Bose QuietComfort Ultra (2nd Gen)': [
    'Consider this for frequent travel or desk listening where you want both adjustable ANC and digital USB-C audio. It folds into its carrying case, supports Bluetooth multipoint, and can play audio while charging over a compatible USB-C connection.',
    'Confirm that the listing says 2nd Gen. Bose rates it for up to 30 hours with noise cancelling on and Immersive Audio off, dropping to 23 hours with Immersive Audio enabled. Decide whether you value those features and packing size enough to pay the premium.',
  ],
};
