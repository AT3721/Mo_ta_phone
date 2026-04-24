let iphone = new Phone("phone-wrapper", 1);

let iphone2 = new Phone("phone-wrapper2", 2);


iphone.setReceiver(iphone2);
iphone2.setReceiver(iphone);
iphone.draw();
iphone2.draw();