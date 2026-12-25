In music, there's something called a comma that means music can never be perfectly in tune. If you define an octave as a frequency ratio of $2:1$ and a perfect fifth as $3:2$, you can never develop a tuning system that has both fully in tune, never mind other intervals. The predominant tuning system today prioritizes the octave and approximates the rest through creating a 12-tone scale via ratios of $\sqrt[12]{2}$. 

I find the philosophical implications of this really interesting. There seems to be a fundamental incompleteness and imperfection in the universe, arising from the incompatibility of the primes (beginning with $3$ and $2$). I think the philosophical implications of numbers are really interesting (and perhaps underexplored, though I admit I haven't looked too much). If we understand time as quantized, each moment (perhaps each Planck time?) can be identified with a particular quantitative state that is necessarily irreducible to the previous states. I believe, though cannot prove, that qualitative phenomena are illusive, that they are ultimately the summation of numerous quantitative relations. At a raw informational, numerical level, we can associate each moment with an astronomically large prime number. This allows us to use modular arithmetic to assign meaning to each moment. It follows that as time continues, as it nests upon itself, relations get increasingly complex. 

I think the inability to perfectly tune music, or the incompatibility of the primes, could explain why time has an inertia to it, for lack of a better word. The universe is inherently incomplete, and its components are inherently in conflict with one another, and this propels novelty and change. 

Perhaps I'm schizophrenic

----

For things that are complete, here's an update on my prime investigations. I arrived at the following identity, which I find really really beautiful:
$$
\sum_{n=1}^\infty \prod_{a=1}^{n} \frac{1}{p_a} + \int_{0^+}^{1}  e^{-\vartheta (1 + 1/u)} du = 1,
\\\\
\sum_{n=1}^\infty \prod_{a=1}^{n} \frac{1}{p_a} + \int_{0^+}^{1} \prod_{a=1}^{1 + 1/u} \frac{1}{p_a} \,du = 1.
$$
In other words, a (scaled) continuous version of this prime sweep fits like a jigsaw puzzle with the original discrete version. Why does it do this? The exciting thing is that I'm not entirely sure. Arithmetically it's clear, but ontologically it's not. At least not to me. 

I was looking for an identity like Euler's, 
$$
e^{\pi i} =-1,
$$
which is infamously beautiful. I think I found it!!! Nothing can beat Euler's identity, and this is considerably longer, but the symmetry of it I hope you also find intriguing, at the very least. Who knows, perhaps this is trivial and I'm just making a big fuss over nothing. 

I also found an even simpler way to describe the first Chebyshev function: 
$$\vartheta(e^x) = \mathcal{M}^{-1}\!\left[ \frac{1}{\zeta(v)} \,\mathcal{M}\!\left( -\mathcal{L}^{-1}\!\left[\frac{(\ln\zeta)'(s)}{s}\right]\!(t) \right)\!(v) \right]\!(x)
\\\\
= \lim_{\epsilon \to 0^+} \frac{1}{\tau^2} \int_{1+\epsilon-i\infty}^{1+\epsilon+i\infty} \int_{1+\epsilon-i\infty}^{1+\epsilon+i\infty} \int_{\ln 2}^{\infty} \frac{(\ln\zeta)'(s)}{\zeta(v)} \cdot \frac{e^{st}}{st}\cdot\left(\frac{x}{t}\right)^v dt\,ds\,dv,$$
where $\tau = 2 \pi \approx 6.28$ (yes I am trying to make this a thing), $\zeta$  is the Riemann zeta function, $\mathcal{M}$ is the Mellin transform and $\mathcal{L}^{-1}$ is the inverse Laplace transform. $1 + \epsilon$ can be any $x \in \mathbb{R}$, but to my knowledge $1 + \epsilon$ converges the fastest. 

This equation doesn't initially seem simple, but I think it's about as simple as you can get from objects not explicitly involving the primes. It was derived from classical identities, but I have no idea if this configuration has been described before or not. But it confirmed my intuition that you can describe the primes purely as the relation between the natural numbers and their logarithms --- albeit through the zeta function, its normalized logarithmic derivative, and various transforms. While less obviously beautiful, I'm kinda more proud of this one, because it was kinda what I was trying to do all along. Again, this feels ontologically significant to me.

This project is sorta like a comma: I arrived at a system that I'm happy with, but there's enough unsatisfying or incomplete that I want to keep searching. But given that I'm not going into pure math, I probably should stop. My projects should probably be more stats oriented given that I'm going into that area. I can't help loving useless things!!!!

I have a few ideas on what to do next. The main one is trying to map the various communities of New Jersey through their demographics. This actually has practical applications for political canvassing. I want to get involved with a campaign and oust some asshole politicians. I'm also just generally curious about my surroundings, since I never really felt like I knew where I lived.

But I did prove to myself that I'm not completely stupid. Maybe people might disagree since I used AI to assist with and correct my math (see [[Achievement]] for more of my thoughts on that), but I know that what I did only happened because I was in the loop. Even if this isn't an Euler-level equation, I am still satisfied with my progress. To me, that reassures me that I can do great things. Maybe that's delusional, but whatever, I need some delusion. 