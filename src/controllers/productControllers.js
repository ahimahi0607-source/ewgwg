import Product from "../models/Product.js";

class ProductController {
  async GetAll(req, res) {
    try {
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      res.status(404).json("Ошибка при получении обьявлений: " + err);
    }
  }
  async CreateProduct(req, res) {
    try {
      const {
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        screen,
        camera,
        battery,
        os,
        cpu,
        ram,
        category,
      } = req.body;

      const newProduct = await Product.create({
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        specs: {
          screen,
          camera,
          battery,
          os,
          cpu,
          ram,
        },
        category,
      });

      res.status(200).json(newProduct);
    } catch (err) {
      res.status(500).json("Ошибка при добавлении товара: " + err);
    }
  }
  async GetById(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);
      if (!product) {
        res.status(404).json("Таких обьявлений не существует!");
      }
      res.status(200).json(product);
    } catch (err) {
      res.status(500).json("Ошибка при выполнении запроса: " + err);
    }
  }

  async Update(req, res) {
    try {
      const { id } = req.params;
      const {
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        specs: screen,
        camera,
        battery,
        os,
        cpu,
        ram,
        category,
      } = req.body;
      const updateProduct = await Product.findByIdAndUpdate(
        id,
        {
          brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        specs: screen,
        camera,
        battery,
        os,
        cpu,
        ram,
        category,
        },
        { new: true }
      );
      if (!updateProduct) {
        res.status(404).json("Таких обьявлений не существует!");
      }
      res.status(200).json(updateProduct);
    } catch (err) {
      res.status(500).json("Ошибка при обновлении: " + err);
    }
  }
  async Delete(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findByIdAndDelete(id);
      if (!product) {
        res.status(404).json("Таких обьявлений не существует!");
      }
      res.status(200).json("Обьявление успешно удален!");
    } catch (err) {
      res.status(500).json("Ошибка при выполнении запроса: " + err);
    }
  }
}

export default new ProductController();
