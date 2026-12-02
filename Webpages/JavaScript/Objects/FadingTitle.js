import ObjectFader from '../../JavaScript/Objects/ObjectFader.js'

function onLoad()
{
	try
	{
		let titleFade = ObjectFader.FadeActionOnly(document.getElementById('title'), 0, 100, 'scroll');
	}
	catch
	{
		console.log("Scrolling functionality is missing.");
	}
}

addEventListener('load', (event) => { onLoad() });
