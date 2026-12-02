export function reparameterize(mu,logVariance,epsilon){if([mu,logVariance,epsilon].some(v=>!Number.isFinite(v)))throw new Error("VAE parameters must be finite.");const sigma=Math.exp(.5*logVariance);return {sigma,z:mu+sigma*epsilon};}
export function klDivergence(mu,logVariance){if(!Number.isFinite(mu)||!Number.isFinite(logVariance))throw new Error("VAE parameters must be finite.");return -.5*(1+logVariance-mu*mu-Math.exp(logVariance));}
export function vaeSample(mu,logVariance,epsilon){const sample=reparameterize(mu,logVariance,epsilon);return {...sample,kl:klDivergence(mu,logVariance)};}
