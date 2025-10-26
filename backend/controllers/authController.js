const asyncHandler = require("express-async-handler"); // importer la dépendance express-async-handler, qui est un middleware utilisé pour gérer les erreurs asynchrones dans les routes d'Express
const bcrypt = require("bcryptjs"); //importer la bibliothèque bcryptjs, qui sera utilisée pour hacher les mots de passe des utilisateurs.
const {
  User,
  validateRegisterUser,
  validateLoginUser,
} = require("../models/User"); // importer plusieurs éléments depuis le fichier de modèle User. Ces éléments incluent le modèle de données User, ainsi que les fonctions validateRegisterUser et validateLoginUser. Ces fonctions sont utilisées pour valider les données d'enregistrement et de connexion des utilisateurs.

/*_______________________________________________
 * @desc    Register New User
 * @route  /api/auth/register
 * @method   POST
 * @access   public
________________________________________________*/
module.exports.registerUserCtrl = asyncHandler(async (req, res) => {
  //exporter la fonction registerUserCtrl en tant que module : Dans Node.js, les modules sont des fichiers JavaScript qui contiennent du code réutilisable. On peut définir des fonctions, des variables et d'autres éléments dans un module, puis les importer et les utiliser dans d'autres parties de notre application.
  const { error } = validateRegisterUser(req.body); // req est utilisé pour accéder aux données envoyées par l'utilisateur lors de l'enregistrement (par exemple, l'adresse e-mail et le mot de passe). res est utilisé pour renvoyer une réponse au client, que ce soit en cas de succès ou d'erreur.
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  let user = await User.findOne({ email: req.body.email }); // vérifier si un utilisateur avec la même adresse e-mail existe déjà dans la base de données.
  if (user) {
    return res.status(400).json({ message: "l'utilisateur existe déjà" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(req.body.password, salt);

  user = new User({
    username: req.body.username,
    email: req.body.email,
    password: hashedPassword,
  });
  await user.save();

  // @TODO   - sending email (verify account)

  res
    .status(201)
    .json({
      message: "Vous vous êtes inscrit avec succès, veuillez vous connecter",
    });
  //validation
  //is user already exists
  // hash the password
  // new user and save it to Db
  // send a response to client
});

/*_______________________________________________
 * @desc   Login User
 * @route  /api/auth/login
 * @method   POST
 * @access   public
________________________________________________*/
module.exports.loginUserCtrl = asyncHandler(async (req, res) => {
  const { error } = validateLoginUser(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(400).json({ message: "email ou mot de passe invalide" });
  }

  const isPasswordMatch = await bcrypt.compare(
    req.body.password,
    user.password
  );
  if (!isPasswordMatch) {
    return res.status(400).json({ message: "email ou mot de passe invalide" });
  }

  // @TODO   - sending email (verify account if not verified)

  const token = user.generateAuthToken();

  res.status(200).json({
    _id: user._id,
    isAdmin: user.isAdmin,
    profilePhoto: user.profilePhoto,
    token,
    username: user.username,
  });
  // validation
  // is user exists
  // hash the password
  // generate token (jwt)
  // response to client
});
