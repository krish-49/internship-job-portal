# PART E : RPS ROBOT (FIXED)

import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

t1 = np.linspace(0,2*np.pi,100)
t2 = np.linspace(0,np.pi,100)
d = np.linspace(0,5,100)

L1 = 2

fig = plt.figure()
ax = fig.add_subplot(111, projection='3d')

point, = ax.plot([0],[0],[2],'go',markersize=8)

ax.set_xlim(-5,5)
ax.set_ylim(-5,5)
ax.set_zlim(0,7)

ax.set_xlabel("X")
ax.set_ylabel("Y")
ax.set_zlabel("Z")

ax.set_title("RPS Robot Animation")


def update(i):

    x = d[i]*np.sin(t2[i])*np.cos(t1[i])
    y = d[i]*np.sin(t2[i])*np.sin(t1[i])
    z = L1 + d[i]*np.cos(t2[i])

    point.set_data([x],[y])
    point.set_3d_properties([z])

    return point,


ani = FuncAnimation(fig, update,
                    frames=len(d),
                    interval=100,
                    blit=False)

plt.show()
