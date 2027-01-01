import './style.css'
import './ui.css'
import './extra.css'
import './mobile.css'
import { Ov } from './game.js'

if (DEV) window.G = Ov
Ov.boot()
