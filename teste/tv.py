import socket,threading
def f(ip,p):
    s=socket.socket();s.setsockopt(1,2,1);s.bind((ip,p));s.listen(50)
    while 1: c,_=s.accept();c.close()
threading.Thread(target=f,args=('127.0.0.1',37123)).start(); f('127.0.0.2',5555)
