import torch
from torch import nn
class Autoencoder(nn.Module):
    def __init__(self):
        super().__init__()
        self.encoder=nn.Sequential(nn.Linear(4,2),nn.ReLU())
        self.decoder=nn.Linear(2,4)
    def forward(self,x):
        z=self.encoder(x)
        return self.decoder(z),z
model=Autoencoder()
x=torch.tensor([[1.,2.,3.,4.]])
reconstruction,latent=model(x)
loss=nn.functional.mse_loss(reconstruction,x)
print("latent shape:",latent.shape)
print("reconstruction shape:",reconstruction.shape)
print("reconstruction loss:",round(loss.item(),4))
