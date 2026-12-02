import Fader from "./Fader.js"
const DEFAULT_HIGHFADE = 100;
const DEFAULT_LOWFADE = 0;
const DEFAULT_TIME = 5;
const MILISECOND_AMPLIFIER = 100;
const DEFAULT_ACTION = "load";

export default class ObjectFader extends Fader
{
	constructor(_element, _lowFade, _highFade, _action, _time)
	{
		super(_lowFade, _highFade, _time);
		this.element = _element;
		this.action = _action;
		this.on = false;

		addEventListener(this.action, (event) => { this.OnAction() });
	}

	static TimeOnly(_element, _time)
	{
		return new ObjectFader(_element, DEFAULT_LOWFADE, DEFAULT_HIGHFADE, _time);
	}

	static FadeOnly(_element, _lowFade, _highFade)
	{
		return new ObjectFader(_element, _lowFade, _highFade, DEFAULT_ACTION, DEFAULT_TIME);
	}

	static FadeActionOnly(_element, _lowFade, _highFade, _action)
	{
		return new ObjectFader(_element, _lowFade, _highFade, _action, DEFAULT_TIME);
	}

	OnAction()
	{
		const totalHeight = document.body.scrollHeight;
		const scrollHeight = window.scrollY;
		const TITLE_FADE = 40;
		const currHeightPercent = totalHeight / scrollHeight;

		if (currHeightPercent < TITLE_FADE && this.on == false)
		{
			this.on = true;
			this.element.style.pointerEvents = "none";
			this.GenerateFade(this.element);
		}
		else if (currHeightPercent > TITLE_FADE && this.on == true)
		{
			this.on = false;

			this.element.style.pointerEvents = "visible";
			this.GenerateFade(this.element);
		}
	}

}
