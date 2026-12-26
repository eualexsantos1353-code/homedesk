import socket
s=socket.socket();s.setsockopt(1,2,1);s.bind(('127.0.0.1',5555));s.listen(50)
while 1: c,_=s.accept();c.close()
