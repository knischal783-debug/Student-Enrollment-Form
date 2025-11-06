app.get('/studentinfo', function(req, res) {
  res.sendFile('StudentInfo.html', { root: __dirname });
});

app.post('/submit-data', function(req, res) {
  var name = req.body.firstName + ' ' + req.body.lastName;
  var Age = req.body.myAge + ' Gender: ' + req.body.gender;
  var Qual = ' Qualification: ' + req.body.Qual;

  res.send({
    status: true,
    message: 'Form Details',
    data: {
      name: name,
      age: Age,
      Qualification: Qual
    }
  });
});
