import { reactive } from 'vue';

export const formStore = reactive({
  prenom: '',
  nom: '',
  fonction: '',
  telephone: '',
  email: '',
//page 2
  entreprise: '',
  adresse: '',
  dateCreation: '',
  siret: '',
  effectif: '',
  structureJuridique: '',
  siteWeb: '',
  autreLieu: '',
  
//page3
  nomSolution: '',
description: '',
problematique: '',
typeInnovation: '',
benefices: '',
caractereInnovant: '',
coconception: '',
implication: '',
comite: ''

});