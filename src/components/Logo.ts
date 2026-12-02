import { Assets, Sprite } from 'pixi.js';

export class Logo extends Sprite {
  constructor() {
    super(Assets.get('ui').textures.logo);

    this.anchor.set(0.5);
  }
}
