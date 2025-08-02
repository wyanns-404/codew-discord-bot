import fs from 'fs';

const file = 'src/database/brangkas.json';

export function getData() {
    if (!fs.existsSync(file)) {
        fs.writeFileSync(file, JSON.stringify({ brangkas: [], logs: [] }, null, 2));
    }
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
}

export function saveData(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export function addItem(brangkasName, itemName, jumlah) {
    const db = getData();
    const brangkas = db.brangkas.find(b => b.nama === brangkasName);
    if (!brangkas) return false;

    const item = brangkas.items.find(i => i.nama === itemName);
    if (item) {
        item.jumlah += jumlah;
    } else {
        brangkas.items.push({ nama: itemName, jumlah });
    }
    saveData(db);
    return true;
}

export function deleteItem(brangkasName, itemName) {
    const db = getData();
    const brangkas = db.brangkas.find(b => b.nama === brangkasName);
    if (!brangkas) return false;

    const index = brangkas.items.findIndex(i => i.nama === itemName);
    if (index === -1) return false;

    brangkas.items.splice(index, 1);
    saveData(db);
    return true;
}

export function depositItems(brangkasName, itemsList, keterangan, user) {
    const db = getData();
    const brangkas = db.brangkas.find(b => b.nama === brangkasName);
    if (!brangkas) return false;

    const logs = [];
    for (const { nama, jumlah } of itemsList) {
        const item = brangkas.items.find(i => i.nama === nama);
        if (item) {
            item.jumlah += jumlah;
        } else {
            brangkas.items.push({ nama, jumlah });
        }
        logs.push(`➕ ${nama}: ${jumlah}`);
    }

    db.logs.push({
        type: 'deposit',
        brangkas: brangkasName,
        items: itemsList,
        keterangan,
        user,
        date: new Date().toISOString()
    });

    saveData(db);
    return logs;
}

export function withdrawItems(brangkasName, itemsList, keterangan, user) {
    const db = getData();
    const brangkas = db.brangkas.find(b => b.nama === brangkasName);
    if (!brangkas) return false;

    const logs = [];
    for (const { nama, jumlah } of itemsList) {
        const item = brangkas.items.find(i => i.nama === nama);
        if (item) {
            item.jumlah -= jumlah;
            if (item.jumlah <= 0) {
                brangkas.items = brangkas.items.filter(i => i.nama !== nama);
            }
            logs.push(`➖ ${nama}: ${jumlah}`);
        }
    }

    db.logs.push({
        type: 'withdraw',
        brangkas: brangkasName,
        items: itemsList,
        keterangan,
        user,
        date: new Date().toISOString()
    });

    saveData(db);
    return logs;
}
