interface EmojiToError { //to prevent compiler errors
	[httpCode: number]: string;
}

export const emojis: EmojiToError = {
	404: '🤷‍♂️', //write any path name to see this
	420: '🫠',
	500: '💥',
};