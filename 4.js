/*
Magic deb nomlangan ==class== yarating uning replace, length, toUpperCase methodlari bo'lsin va shu methodlar o'z nomidek ish bajarsin!.
example
const magic = {
	replace(a, b){
	...
	},
	length(data){
	//har qanday data bersak ham uni uzunligini qaytarsin
	},
	toUpperCase(str){
	/*stringni Katta harflar bilan yozadigan qilsin buni o'ziz yozib chiqing tayyor codedan yoki string methodidan foydalanmang
 obj = {
	"a":"A"
	...
	}
	},
	repeat(data, n){
	data qanday bo'lsa ham n marotaba ko'paytirib qaytarsin
repeat("salom",2) => "salom salom"
		}
	count(str){
// strda har bir harf necha marotabadan takrorlanganini hisoblaydigan algorithm tuzing!
//count("hello world") => {h:1, e:1, l:3, o:2, ... }
	}
}
*/
class Magic{
	replace(a,b){
		let res = b
		console.log("Before  a =", a, "b = ", b)
		b = a
		a = res
		console.log("After a = ", a, "b =  ", b)
		return "DONE"
	}
	length(data){
		console.log("Length: ", data.length)
		return "DONE"
	}
	toUpperCase(str){
	const obj = {
  "a": "A",
  "b": "B",
  "c": "C",
  "d": "D",
  "e": "E",
  "f": "F",
  "g": "G",
  "h": "H",
  "i": "I",
  "j": "J",
  "k": "K",
  "l": "L",
  "m": "M",
  "n": "N",
  "o": "O",
  "p": "P",
  "q": "Q",
  "r": "R",
  "s": "S",
  "t": "T",
  "u": "U",
  "v": "V",
  "w": "W",
  "x": "X",
  "y": "Y",
  "z": "Z",
  }
		let res = ""
		for(let key of str){
			if(key in obj)
				res = res += obj[key]
			else
				res = res + "   "
		}
		return res
	}
	repeat(data, n){
		let res = ""
		for(let i = 0; i < n; i ++){
			res = res + "   " + data
		}
		return res
	}
	count(str){
		let res = new Map()
		let strn = str.split("").map(item=> item.trim())
		strn.forEach(item => {res.set(item, (res.get(item) || 0)+ 1)})
		return res
	}
}
let instance = new Magic()
console.log(instance.count("Hello world"))
console.log(instance.length(["I", "You", "We"]))
console.log(instance.repeat("salom", 2))
console.log(instance.replace(8, 12))
console.log(instance.toUpperCase("i am still struggling to discover it"));


