import TodoModel from "../module/TodoModule.js";
export const AddTodo = async (req, res) => {
  try {
    const newadd = new TodoModel(req.body);
    const saveUser = await newadd.save();
    console.log(saveUser);
    res.status(201).json({ message: "Todo Add", data: saveUser });
  } catch (err) {
    console.error(" Save error: ", err.message);
    res.status(500).json({ message: "Failed to save", error: err.message });
  }
};

export const AllDataShow = async (req, res) => {
  try {
    const employees = await TodoModel.find();
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Todo" });
  }
};
export const DeleteTodo = async (req, res) => {
  try {
    const result=await TodoModel.findByIdAndDelete(req.params.id);
     if (!result) {
      return res.status(404).json({ message: "Todo not found" });
    }

    const updatedList = await TodoModel.find();
    res.json(updatedList);
  } catch (err) {
     res.status(500).json({ error: err.message });
  }
};
export const UpdateTodo = async (req, res) => {
  const updated = await TodoModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

