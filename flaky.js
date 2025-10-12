// api/flaky.js
let counter = 0; // демо: сбрасывается при холодном старте
module.exports = async (req, res) => {
  counter++;
  // первые две попытки падаем, третья — успех
  if (counter < 3) {
    return res.status(500).json({ ok:false, attempt: counter, error:"Transient failure" });
  }
  return res.status(200).json({ ok:true, attempt: counter });
};