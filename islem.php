<?php
// Yalnızca POST isteğini kabul et
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.html'); exit; }

// Güvenlik süzgeci: trim ile boşlukları at, htmlspecialchars ile HTML'i etkisiz hale getir
function temizle($alan) {
    return htmlspecialchars(trim($_POST[$alan] ?? ''), ENT_QUOTES, 'UTF-8');
}
$ad = temizle('ad'); $email = temizle('email'); $konu = temizle('konu'); $mesaj = temizle('mesaj');

// Sunucu tarafı kontrol (JS kapalı olsa bile korur)
if ($ad === '' || $konu === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($mesaj) < 10) {
    http_response_code(400);
    exit('Eksik veya hatalı bilgi. Lütfen formu yeniden doldurun. <a href="index.html#iletisim">Forma dön</a>');
}

// Kayıt dosyasına ekle (LOCK_EX: aynı anda iki yazma çakışmasın)
$satir = date('d.m.Y H:i') . " | $ad | $email | $konu | " . str_replace(["\r", "\n"], ' ', $mesaj) . PHP_EOL;
file_put_contents('kayitlar.txt', $satir, FILE_APPEND | LOCK_EX);
?>
<!DOCTYPE html>
<html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mesajınız alındı | Kuyu Kahve</title><link rel="stylesheet" href="style.css"></head>
<body><main class="bolum">
<h1 style="color:var(--ana)">Teşekkürler, <?= $ad ?>.</h1>
<p>Mesajınız bize ulaştı. Gönderdiğiniz bilgiler:</p>
<div class="kart"><p><b>E-posta:</b> <?= $email ?></p><p><b>Konu:</b> <?= $konu ?></p><p><b>Mesaj:</b> <?= nl2br($mesaj) ?></p></div>
<p><a class="btn" href="index.html">Ana sayfaya dön</a></p>
</main></body></html>
