import torch
mu=torch.tensor([0.5])
log_var=torch.tensor([-0.5])
std=torch.exp(0.5*log_var)
epsilon=torch.tensor([1.0])
z=mu+std*epsilon
kl=-0.5*torch.sum(1+log_var-mu.pow(2)-log_var.exp())
print("std:",round(std.item(),4))
print("latent sample:",round(z.item(),4))
print("KL divergence:",round(kl.item(),4))
