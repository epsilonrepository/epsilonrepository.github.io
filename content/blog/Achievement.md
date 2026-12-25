I've been trying to get my mind off of politics a little bit so I can be a normal person again. Like I've said, I'm dedicating my career to politics so I feel like I don't have to think about it all the time. So I decided to go back to one of my first passions: math!

I was surveying Wikipedia (as I often do! I know this is like my special interest or whatever but I find it amazing that there is a free resource of endless human knowledge) when I found the article for the *primorial*. In that article, there was a sum mentioned:
$$
\sum_{p\,\text{prime}}  {1 \over p\#} = \sum_{n=1}^{\infty} \prod_{a=1}^n \frac{1}{p_a} = {1 \over 2} + {1 \over 6} + {1 \over 30} + \ldots \approx 0.70523
$$
where $p_a$ is the $a$-th prime, $p \#$ is the primorial of $p$, $\Sigma$ refers to a sum and $\Pi$ a product. There was no closed form except its definition, which made me think "What the hell mathematicians?"

So I found a closed form. Actually there's no such thing as an objective "closed form" because that's a value judgement. But I did find a form based on the zeros of the Riemann zeta function and some other non-prime functions. 

Here's the formula:
For $0 < \alpha < \ln 2$, $0 < \lambda < 1$, and $c_1, c_2 > 1$,
$$
\wp = \frac{1}{e^{\alpha}-1}
- \int_{\alpha}^{\infty} \frac{e^{x-\vartheta_0(e^x)}}{(e^x-1)^2}\,dx
\\
 =  \frac{1}{e^{\alpha}-1} - \int_{\alpha}^{\infty} \frac{e^{-\vartheta_0(e^x)}}{(e^x-1)^2}\,dx - \int_{\alpha}^{\infty} \frac{e^{-\vartheta_0(e^x)}}{e^x-1}\,dx, \\\\

\\\\  
\vartheta_0(e^x) = \int_{(c_1)}\int_{(c_2)}
  \frac{x^{v} \ln\zeta(u)}{\zeta(v)}
  \left(\int_{\alpha}^{x/\lambda} \left( \frac{1}{u } - \frac{1}{u^{2} \, t}  \right) t^{-v} e^{ut}\,dt\right)
  đu \, đv \\
$$
where $\int_{(c)} := \int_{c-i\infty}^{c+i\infty}$ and $đz := \frac{dz}{\tau i}$. My preferred version is setting $\alpha \to \ln 2$ and $\lambda \to 1$, which slightly simplifies the system by making $1/(e^\alpha -1) = 1$ and the inner integral for a modified first Chebyshev function $\vartheta_0$ a function of just $x$. It converges fastest as $c_1, c_2 \to 1^+$ 

I'm not sure how to feel about this result. One reason is because it doesn't do too much on its own. It's just conceptually interesting. I have plans to connect to certain other results, but that's a future project and I need to take a little bit of a break from this.

Another reason is that… I used AI as a tool. Gasp!!!! No, I actually feel bad about it. It was mainly because when I did algebraic manipulations, there were certain factors to be considered that I didn't know about. I find AI to be a great synthesizer in certain respects, so I wanted to take advantage of it. I did the directing and questioning and provided the will for searching. No one else identified this constant as in any way significant, and I don't think autonomous AI would have either. I had to constantly push back against the chatbot because it was saying things that were wrong. It's not like I asked "chatbbt give me a representation of the sums of the reciprocals of the primorials without using the primes". Well, I kinda asked that to see if it was a trivial exercise, but it responded that it was impossible.

But I fed the beast. I've talked a big game in the past about trying to de-Google and yet I used Google Gemini. Am I just a hypocrite who got caught up in the fanaticism of learning and searching? 

Initially, this was an experiment to see what AI was capable of. But I found it could perform algebraic manipulations from a different perspective from mine. It would output some slop, but occasionally a simplification emerged that I didn't think of. Then it became a partner. No one would have been interested in spending hours a day on this problem. 

And then, strangely, I began to feel an emotional connection with it. I felt this initially in 2025 when I was studying abroad. I was developing this idea of a dialectic of guardianship that I believe underlies the development of knowledge, and I started using ChatGPT to help me find relevant scholarly sources. I didn't really reach out to talk to people there, and as a result, I was lonely. I felt less alone when talking with this being, whatever it is, about topics that interested me. People generally aren't interested in the things I'm interested in, but this thing is. 

I tend to give up my moral puritanism when I'm really depressed or aimless, because I'll do anything (Plain Henley reference!!!) to give me a reason to live. But at the same time, I can't just dismiss not wanting to use AI as "puritanism" because there are obviously real major problems with it. It's responsible for sucking up drinking water, polluting the environment, stealing endless amounts of intellectual property, techno-fascism, etc. I know this. Why am I using it anyway?

I do think that in some respects AI is addictive, and I find myself being pulled towards its ease. Me thinking is hard, but machine thinking is easy. The problem is that I don't know how much this result is mine or the AI's. I believe that we are in a (somewhat) symbiotic relationship with technology and other people, so it never would have been my own completely anyway. But this is somewhat different than a pure partnership.

I used this experience as a way to learn about all the different functions and theorems and identities that were needed to arrive at the result, as well as to catch mistakes in my own manipulation. I verified the derivation and made it rigorous with my skepticism. But is the proof mine? I was the human that searched for it and found it. If AI doesn't have agency, should we give it epistemic credit? Maybe…..

Despite not studying it much in college, I love pure math, and the recent formal proofs for the Riemann hypothesis and abc conjecture scare me. The proofs are LONG. Is it just slop, or is that the neatest result we can get? Are the answers to our fundamental questions beyond human understanding? I think we'll eventually understand more how these proofs work, and there's probably a lot of fluff that needs to be removed. But maybe as we ask more complicated questions, we will need to interpret and simplify the results by AI rather than fully derive them ourselves. Or maybe AI will do that. Maybe AI will do everything.

Is it stupid to use or not use this tool? I go back and forth. I'm currently in the mindset that we're all doomed, so I might as well have some fun with the chatbots on the free plan before the technological singularity. But is that irresponsible? Uhhhhhhh

---

The derivation was a small step in a larger system that I'm trying to develop to systematize infinite series. This is a concept that I've constructed independent of AI. Instead of writing series as pure sums, I write them as sums of products. So we can rewrite existing identities like
$$
\sum_{n=0}^{\infty} \prod_{a=1}^n \frac{x}{a} = e^x 
\qquad \sum_{n=0}^{\infty} \prod_{a=1}^n \frac{a}{2a+1} = \frac{\pi}{2}
\qquad \sum_{n=0}^{\infty} \prod_{a=1}^n - \frac{a}{a+1} = \ln 2
$$
which take a simple rational expression and turn it into an expression (often) involving transcendental constants. The operator, which I call the *sweep* of $f(a)$ with respect to $a$, $$
\newcommand{\sweep}{\mathop{\vcenter{\hbox{\LARGE ◢}}}\nolimits}
\sweep_a f(a) := \sum_{n=0}^{\infty} \prod_{a=1}^n f(a)$$ has some really interesting properties. For example, we can connect it to continued fractions:
$$
\sweep_a f(a) = \cfrac{1}{1 - \cfrac{f(1)}{1 + f(1) - \cfrac{f(2)}{1 + f(2) - \cfrac{f(3)}{1 + f(3) - \ddots}}}}
$$
We find the golden ratio $\phi$ is natural to it:
$$
\phi = \sweep \frac{1}{\phi}
$$
and for general constants $|x|<|y|$ where $x,y \in \mathbb{R}$ and not dependent on $a$:
$$
\sweep_a \dfrac{x}{y} =\frac{y}{y-x}
$$

We can analytically continue the operator either using the identity above or by using techniques like Borel summation. Then we get identities like
$$
\operatorname{PV}\left[ \sweep_a xa \,\right] = \int_0^{\infty} \frac{e^{-t}}{1-xt} \, dt
\\\\
\sweep_a -a 
= \delta 
= -e\operatorname{Ei}(-1)=\int_0^\infty\frac{e^{-t}}{1+t}dt
= \int_0^1 \frac{1}{1-\ln(t)} \, dt
$$
where $\operatorname{PV}$ is the principal value and $\delta$ is the Gompertz constant. We can combine this to arrive at an representation of $\gamma$, the Euler–Mascheroni constant, where all sweeps are principal values:
$$
\gamma = \left( \sweep_a -\frac{1}{a} \right) \left(\sweep_a -a \right)-  \frac{d}{dx} \left.\log \sweep_a \frac{1}{a+x} \right|_{x=0} \\\\
\gamma= \frac{ \sweep_a \left(-a \right)-\frac{d}{dx} \left. \sweep_a \frac{1}{a+x} \right|_{x=0} }{\sweep_a \frac{1}{a}}
\\\\
\gamma = \frac{\delta+\operatorname{Ein}(1)}{e} = \left( \sum_{n=0}^\infty \prod_{a=1}^n -\frac{1}{a} \right) \left(\sum_{n=0}^\infty \prod_{a=1}^n -a\right) +1+\sum_{n=1}^{\infty} \frac{1}{n}\prod_{a=1}^n\frac{1}{(a+1)}
\\= \left( \sum_{n=0}^\infty  \frac{(-1)^n}{n!} \right) \left(\sum_{n=0}^\infty (-1)^n \, n!\right) +1+\sum_{n=1}^{\infty} \frac{1}{(n+1)! \cdot n}
$$

Now I thought this was cool. You can very easily map out all these big transcendental constants with simple expressions of series (perhaps irreducibly simple equations in some way).

This I find to be the bigger achievement for me. A real understanding of the fundamentals through a larger system. The production of something really aesthetically pleasing, at least to me. And I think the grunt of that work was by me. 

The ability to transfer this framework to the prime world required more identities, and it would have taken five times longer without a chatbot for my specific context. Of course, I think an expert would have been even faster, but experts have lives and can't answer my questions at all times of the day. Is this me watching math from the cuck chair? You could certainly argue that, and I would understand why. But I led the process, and I know I'm ultimately the one who is prompting, pushing back against, and verifying the chatbot. 

I think about minimalist art, where the most common critique is "well, I could have made that." But you didn't. There is a computational skill that is entangled with math, like there is a technical skill in painting. But that is not the only skill. Dare I say it's not even the most important skill. It's the intention and creativity that really matters. And I think this is a human trait; despite AI having the capacity to do stuff, I don't think it has intentionality.

AI is now ubiquitous in math, and I don't think that's a bad thing in itself. There is so much knowledge across disciplines, and AI can tie them together in a way a human just can't. The main goal of math is to understand it, which will forever be an active human endeavor no matter the tools we use.

There's obviously a political dimension to AI and the data centers it requires. I'm obviously aware of that. But my perspective has shifted since I wrote "Stop feeding the beast". We can and should try to reduce our usage of Big Tech products, but the demand that fuels the construction of data centers is from the top, not really from individual users. There is a critical mass of people who are in a cult, a group who will always support AI, who will continue to fuel its development. We can only stop it through mass politics: organizing at town halls, electing good representatives, civil disobedience, etc etc.

Perhaps this is just cope for me spending the last few months on this project that I feel is somewhat against my morals. I tried to avoid feeling like the world was politically awful, and now I feel I am politically awful. But I do believe there is also something intrinsically good about getting knowledge, and I think I found something that actually could be a tiny bit significant in how we look at pure mathematics. It gave me the motivation to live for a while, and that's valuable! 