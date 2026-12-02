import torch
x0=torch.tensor([0.8])
noise=torch.tensor([-0.6])
t=500
steps=1000
betas=torch.linspace(0.0001,0.02,steps)
alphas=1.0-betas
alpha_bars=torch.cumprod(alphas,dim=0)
a_bar=alpha_bars[t-1]
xt=torch.sqrt(a_bar)*x0+torch.sqrt(1-a_bar)*noise
print("alpha_bar:",round(a_bar.item(),4))
print("noisy sample:",round(xt.item(),4))
