let nokia = new Phone("phone-wrapper", 1, "Nokia");

let iphone = new Phone("phone-wrapper2", 2, "Iphone");


iphone.setReceiver(nokia);
nokia.setReceiver(iphone);

nokia.draw();
iphone.draw();