import Fader from "./Fader.js"
const AFFIX = "Contents"
const DEFAULT_HIGHFADE = 100;
const DEFAULT_LOWFADE = 0;
const DEFAULT_TIME = 4;

export default class SectionFader extends Fader
{

	constructor(_focusedID, _groupName)
	{
		var element = document.getElementById(_focusedID);
		super(DEFAULT_LOWFADE, DEFAULT_HIGHFADE, 3.5);
		this.currAttrib = " ";
		this.focusedID = _focusedID;
		this.groupName = _groupName;
		addEventListener("click", (event) => { this.ChangeView(event); });
		this.element = document.getElementById(this.focusedID + AFFIX);
		this.AutoStart();
	}

	Show()
	{
		this.fadeOut = true;
		this.element.style.visibility = "visible";
		this.element.style.pointerEvents = "visible";
		this.GenerateFade(this.element);
	}

	Hide()
	{
		this.fadeOut = false;
		this.element.style.pointerEvents = "none";
		this.GenerateFade(this.element);
	}

	
	ShowInstant()
	{
		this.element.style.visibility = "visible";
	}

	HideInstant()
	{
		this.element.style.visibility = "hidden";
	}

	ChangeView(category)
	{
		if (this.currAttrib != event.target.getAttribute('id'))
		{
			this.currAttrib = event.target.getAttribute('id')
			if (event.target.className == this.groupName)
			{
				if (this.currAttrib == this.focusedID)
				{
					
					this.Show();
				}
				else
				{
					this.Hide();
				}
			}
		}
	}
	ChangeViewInstantly(category)
	{
		if (event.target.className == this.groupName)
		{
			if (event.target.ID == this.focusedID)
			{
				this.ShowInstant();
			}
			else
			{
				this.HideInstant();
			}
		}
	}

	AutoStart()
	{
		var filename = window.location.href;
		var section;
		var segments = filename.split('#');
		if (segments.length > 1 )
			section = segments.pop();
		else
			section = "homeContents";
		console.log(section);
		console.log(this.focusedID);
		if (section == this.focusedID + AFFIX)
		{
			this.ShowInstant();
		}
		else
		{
			this.HideInstant();
		}

	}
}
