# PART C : PPP ROBOT (FIXED)

import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

d = np.linspace(0,5,100)

fig = plt.figure()
ax = fig.add_subplot(111, projection='3d')

# Initial point
point, = ax.plot([0],[0],[0],'ro',markersize=8)

ax.set_xlim(0,5)
ax.set_ylim(0,5)
ax.set_zlim(0,5)

ax.set_xlabel("X")
ax.set_ylabel("Y")
ax.set_zlabel("Z")

ax.set_title("PPP Robot Animation")


def update(i):

    x = d[i]
    y = d[i]
    z = d[i]

    point.set_data([x],[y])
    point.set_3d_properties([z])

    return point,


ani = FuncAnimation(fig, update,
                    frames=len(d),
                    interval=100,
                    blit=False)

plt.show()
