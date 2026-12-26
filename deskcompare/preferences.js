'use strict';

// Editorial uses based on the listed specifications and buying notes.
const preferences = {
  monitors: {
    'Office & study': ['Zebronics ZEB-EA122', 'Frontech MON-0061', 'Acer EK220Q J0', 'Acer SA222Q', 'Acer SA272U P1', 'Acer Nitro XV272U X1'],
    'Small desk': ['Zebronics ZEB-EA122', 'Frontech MON-0061', 'Acer EK220Q J0', 'Acer SA222Q'],
    'Gaming': ['Acer Nitro XV272U X1'],
  },
  hubs: {
    'Connect USB accessories': ['Portronics Mport 31C', 'Portronics Mport Mino C', 'Portronics Mport 8 (POR-2149)', 'Amkette 7-in-1 USB-C Hub', 'Flipkart SmartBuy FKSB-8HUB', 'Portronics Mport One (9-in-1)'],
    'Connect an HDMI monitor': ['Portronics Mport 8 (POR-2149)', 'Amkette 7-in-1 USB-C Hub', 'Portronics Mport One (9-in-1)'],
    'Read camera cards': ['Portronics Mport 8 (POR-2149)', 'Amkette 7-in-1 USB-C Hub', 'Portronics Mport One (9-in-1)'],
  },
  webcams: {
    'Everyday video calls': ['Lapcare Lapcam HD', 'Kreo Owl Lite', 'Logitech C270', 'Logitech Brio 100', 'Lenovo 300 FHD', 'Logitech Brio 300', 'Logitech C920 HD Pro'],
    'Physical privacy shutter': ['Logitech Brio 100', 'Logitech Brio 300'],
    'Presenting objects up close': ['Logitech C920 HD Pro'],
  },
  headphones: {
    'Calls & desk use': ['TRIGGR Trinity 2', 'Sony WH-CH520', 'JBL Tune 520BT', 'JBL Tune 770NC', 'Sony WH-CH720N', 'JBL Live 770NC', 'Sony WH-1000XM5', 'Bose QuietComfort Ultra (2nd Gen)'],
    'Commute & travel': ['Soundcore Q20i', 'JBL Tune 770NC', 'Sony WH-CH720N', 'Sennheiser Accentum Wireless', 'JBL Live 770NC', 'Sony WH-1000XM5', 'Bose QuietComfort Ultra (2nd Gen)'],
    'Music & podcasts': ['TRIGGR Trinity 2', 'Leaf Bass X414', 'Sony WH-CH520', 'JBL Tune 520BT', 'Soundcore Q20i', 'JBL Tune 770NC', 'Sony WH-CH720N', 'Sennheiser Accentum Wireless', 'JBL Live 770NC', 'Sony WH-1000XM5', 'Bose QuietComfort Ultra (2nd Gen)'],
  },
};
