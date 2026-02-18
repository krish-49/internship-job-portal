# PART A : 2R ROBOT (GUI + ANIMATION)

import numpy as np
import tkinter as tk
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

L1 = 5
L2 = 4

root = tk.Tk()
root.title("2R Robot GUI")

t1 = tk.DoubleVar()
t2 = tk.DoubleVar()

tk.Scale(root,from_=0,to=360,variable=t1,
         label="Theta1").pack()

tk.Scale(root,from_=0,to=360,variable=t2,
         label="Theta2").pack()

fig,ax = plt.subplots()

ax.set_xlim(-10,10)
ax.set_ylim(-10,10)
ax.set_aspect('equal')
ax.set_title("2R Robot")

line, = ax.plot([],[],'o-',lw=3)

# Reference circle
t = np.linspace(0,2*np.pi,100)
ax.plot(6*np.cos(t),6*np.sin(t),'r--')

def update(i):

    th1 = np.deg2rad(t1.get())
    th2 = np.deg2rad(t2.get())

    x1 = L1*np.cos(th1)
    y1 = L1*np.sin(th1)

    x2 = x1 + L2*np.cos(th1+th2)
    y2 = y1 + L2*np.sin(th1+th2)

    line.set_data([0,x1,x2],[0,y1,y2])

    return line,

ani = FuncAnimation(fig,update,interval=100)

plt.show()
root.mainloop()
