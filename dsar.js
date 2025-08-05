// routes/dsar.js

router.get('/', async (req, res) => {
  try {
    const user = req.user; // assuming JWT decoded user is available

    let query = {};
    if (user.role === 'analyst') {
      query = { assignedTo: user.name }; // filter for analyst
    }

    const dsars = await DSAR.find(query);
    res.json(dsars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
