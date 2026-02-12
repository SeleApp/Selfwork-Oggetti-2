const agenda = {
	contatti: [
		{ nome: "Mario Rossi", telefono: "3331234567" },
		{ nome: "Luca Bianchi", telefono: "3209876543" },
		{ nome: "Giulia Verdi", telefono: "3495556677" }
	],

	mostraTutti() {
		if (this.contatti.length === 0) {
			console.log("Agenda vuota.");
			return [];
		}
		console.log("Contatti in agenda:");
		this.contatti.forEach((contatto, index) => {
			console.log(`${index + 1}. ${contatto.nome} - ${contatto.telefono}`);
		});
		return this.contatti;
	},

	mostraContatto(nome) {
		const contatto = this.contatti.find(
			(c) => c.nome.toLowerCase() === nome.toLowerCase()
		);
		if (!contatto) {
			console.log(`Contatto "${nome}" non trovato.`);
			return null;
		}
		console.log(`Contatto: ${contatto.nome} - ${contatto.telefono}`);
		return contatto;
	},

	eliminaContatto(nome) {
		const indice = this.contatti.findIndex(
			(c) => c.nome.toLowerCase() === nome.toLowerCase()
		);
		if (indice === -1) {
			console.log(`Contatto "${nome}" non trovato.`);
			return false;
		}
		const [rimosso] = this.contatti.splice(indice, 1);
		console.log(`Contatto rimosso: ${rimosso.nome}`);
		return true;
	},

	aggiungiContatto(nome, telefono) {
		if (!nome || !telefono) {
			console.log("Nome e telefono sono obbligatori.");
			return false;
		}
		const esiste = this.contatti.some(
			(c) => c.nome.toLowerCase() === nome.toLowerCase()
		);
		if (esiste) {
			console.log(`Contatto "${nome}" già presente.`);
			return false;
		}
		this.contatti.push({ nome, telefono });
		console.log(`Contatto aggiunto: ${nome} - ${telefono}`);
		return true;
	},

	modificaContatto(nome, nuovoNome, nuovoTelefono) {
		const contatto = this.contatti.find(
			(c) => c.nome.toLowerCase() === nome.toLowerCase()
		);
		if (!contatto) {
			console.log(`Contatto "${nome}" non trovato.`);
			return false;
		}
		if (nuovoNome) {
			contatto.nome = nuovoNome;
		}
		if (nuovoTelefono) {
			contatto.telefono = nuovoTelefono;
		}
		console.log(
			`Contatto modificato: ${contatto.nome} - ${contatto.telefono}`
		);
		return true;
	}
};

// Esempi d'uso
agenda.mostraTutti();
agenda.mostraContatto("Luca Bianchi");
agenda.aggiungiContatto("Anna Neri", "3281112233");
agenda.eliminaContatto("Mario Rossi");
agenda.modificaContatto("Giulia Verdi", "Giulia Gialli", "3490001122");
agenda.mostraTutti();
