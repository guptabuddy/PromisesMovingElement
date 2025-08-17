const moveX = (el, distance, delay) => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			const elPlace = el.getBoundingClientRect();
			let winWidth = window.innerWidth;
			let elLeft = elPlace.left;
			let elRight = elPlace.right;
			// let elWidth = elPlace.width;
			if (elRight + distance < winWidth) {
				el.style.transform = `translateX(${elLeft + distance}px)`;
				resolve({ elRight, distance, winWidth, elPlace });
			} else {
				reject({ elRight, distance, winWidth });
			}
		}, delay);
	});
};

const el = document.querySelector("button");

moveX(el, 100, 1000)
	.then(() => moveX(el, 100, 1000))
	.then(() => moveX(el, 100, 1000))
	.then(() => moveX(el, 100, 1000))
	.then(({ elRight, winWidth, elPlace }) => {
		console.log(elPlace);
		console.log(`Now element right boundary is at ${elRight} px, and window width is ${winWidth} px.`);
	})
	.catch(({ elRight, distance, winWidth }) => {
		console.log(
			`Element is at ${elRight} px, entered distance is ${distance} px, window width is ${winWidth} px. So another move will take the element out of the screen.`
		);
	});
