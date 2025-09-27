"use strict";

import UserModel from "./model/UserModel.js";
import UserView from "./view/UserView.js";
import UserViewModel from "./viewmodel/UserViewModel.js";

const model = new UserModel("Alice");
const view = new UserView(document.getElementById("app"));
const viewModel = new UserViewModel(model, view);

viewModel.init();