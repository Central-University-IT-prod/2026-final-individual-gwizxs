import { makeAutoObservable } from 'mobx'

import auctionSrc from 'shared/assets/songs/auction.wav'
import catInBagSrc from 'shared/assets/songs/catInBag.ogg'
import successSrc from 'shared/assets/songs/success.wav'
import timeLeftSrc from 'shared/assets/songs/timeLeft.wav'
import wrongSrc from 'shared/assets/songs/wrong.mp3'

type SoundName = 'success' | 'wrong' | 'timeLeft' | 'catInBag' | 'auction'

const SOUND_MAP: Record<SoundName, string> = {
	success: successSrc,
	wrong: wrongSrc,
	timeLeft: timeLeftSrc,
	catInBag: catInBagSrc,
	auction: auctionSrc,
}

export class SoundStore {
	private _currentAudio: HTMLAudioElement | null = null
	private _isEnabled: () => boolean
	private _getVolume: () => number

	constructor(isEnabled: () => boolean, getVolume: () => number) {
		makeAutoObservable(this)
		this._isEnabled = isEnabled
		this._getVolume = getVolume
	}

	play = (sound: SoundName) => {
		if (!this._isEnabled()) return
		if (this._currentAudio) {
			this._currentAudio.pause()
			this._currentAudio.currentTime = 0
		}
		const audio = new Audio(SOUND_MAP[sound])
		audio.volume = this._getVolume()
		this._currentAudio = audio
		audio.play().catch(() => { })
	}

	stop = () => {
		if (this._currentAudio) {
			this._currentAudio.pause()
			this._currentAudio.currentTime = 0
			this._currentAudio = null
		}
	}
}

