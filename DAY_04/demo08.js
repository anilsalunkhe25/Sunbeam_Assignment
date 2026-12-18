function arithmeticExecuter(fn, n1 = 0, n2 = 0, n3 = 0, n4 = 0) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}

arithmeticExecuter((n1, n2) => n1 - n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 * n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 / n2, 20, 10)

arithmeticExecuter((n1, n2) => n1 / n2, 20, 10, 5, 2
)
arithmeticExecuter((n1, n2) => n1 / n2, 20, 10, 3)

function add(n1, n2) {
  let res = n1 + n2;
  console.log(`Result - ${res}`)
}

add(20, 10)
add(20, 20)
add(20, 30)
add(20, 40)